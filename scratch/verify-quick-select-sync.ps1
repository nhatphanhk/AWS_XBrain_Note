$ErrorActionPreference = 'Stop'
$taskRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$utf8 = [Text.UTF8Encoding]::new($false, $true)
$baseline = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'quick-select-sync-baseline.json'), $utf8) | ConvertFrom-Json
$issues = [Collections.Generic.List[object]]::new()
$targets = @((Get-ChildItem -LiteralPath (Join-Path $taskRoot 'KEYWORD_QUICK_SELECT') -File -Filter '*.md')) + @(Get-Item -LiteralPath (Join-Path $taskRoot 'EXAM_VOCABULARY.md'))
$linkCount = 0
$fenceCount = 0
$newTableRows = 0
$sourceLinks = [Collections.Generic.HashSet[string]]::new([StringComparer]::OrdinalIgnoreCase)
$fileStats = @()

Push-Location $taskRoot
try {
    foreach ($file in $targets) {
        $body = [IO.File]::ReadAllText($file.FullName, $utf8)
        $relative = $file.FullName.Substring($taskRoot.Length+1).Replace('\','/')
        $diff = @(git -c core.safecrlf=false diff --unified=0 -- $relative 2>$null)
        $added = [Collections.Generic.HashSet[int]]::new()
        $currentLine = 0
        foreach ($change in $diff) {
            if ($change -match '^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@') { $currentLine=[int]$Matches[1]; continue }
            if ($change.StartsWith('+++') -or $change.StartsWith('---')) { continue }
            if ($change.StartsWith('+')) { $null=$added.Add($currentLine); $currentLine++ }
            elseif ($change.StartsWith(' ')) { $currentLine++ }
        }
        if ($added.Count -eq 0) { $issues.Add(@{Check='TargetChanged'; File=$relative}) }
        $fence = $null
        $tableColumns = 0
        $lines = $body -split '\r?\n'
        for ($i=0; $i -lt $lines.Count; $i++) {
            $line = $lines[$i]
            if ($line -match '^\s*(`{3,}|~{3,})(.*)$') {
                if ($null -eq $fence) { $fence=$Matches[1]; $fenceCount++ }
                elseif ($Matches[1][0] -eq $fence[0] -and $Matches[1].Length -ge $fence.Length -and $Matches[2].Trim() -eq '') { $fence=$null }
                continue
            }
            if ($null -ne $fence) { continue }
            foreach ($match in [regex]::Matches($line, '(?<!!)\[[^\]\r\n]*\]\((?<dest><[^>]+>|[^)\r\n]+)\)')) {
                $dest = $match.Groups['dest'].Value.Trim().Trim('<','>')
                if ($dest -match '^[a-zA-Z][a-zA-Z0-9+.-]*:' -or $dest.StartsWith('#')) { continue }
                $dest = [Uri]::UnescapeDataString(($dest -split '#',2)[0])
                if (-not $dest) { continue }
                $linkCount++
                $path = [IO.Path]::GetFullPath((Join-Path $file.DirectoryName $dest))
                if (-not (Test-Path -LiteralPath $path)) { $issues.Add(@{Check='InternalLink'; File=$relative; Line=$i+1; Detail=$dest}) }
                if ($path.StartsWith((Join-Path $taskRoot 'AWS_Services'), [StringComparison]::OrdinalIgnoreCase)) { $null=$sourceLinks.Add($path) }
            }
            if ($line -match '^\s*\|.*\|\s*$') {
                $columns = ([regex]::Split($line.Trim().Trim('|'), '(?<!\\)\|')).Count
                if ($tableColumns -eq 0) { $tableColumns=$columns }
                if ($added.Contains($i+1)) {
                    $newTableRows++
                    if ($columns -ne $tableColumns) { $issues.Add(@{Check='TableColumns'; File=$relative; Line=$i+1; Expected=$tableColumns; Actual=$columns}) }
                }
            } else { $tableColumns=0 }
            if ($added.Contains($i+1)) {
                $plain = [regex]::Replace($line, '`[^`\r\n]*`', '')
                if ($plain -match '(?<!\\)\$\d') { $issues.Add(@{Check='NewCurrency'; File=$relative; Line=$i+1}) }
                if (([regex]::Matches($plain, '(?<!\\)\$').Count % 2) -ne 0) { $issues.Add(@{Check='NewDollarBalance'; File=$relative; Line=$i+1}) }
            }
        }
        if ($null -ne $fence) { $issues.Add(@{Check='CodeFence'; File=$relative}) }
        $before = @($baseline.Targets | Where-Object Path -eq $file.FullName)[0]
        $fileStats += [pscustomobject]@{File=$relative; PreviousLines=$before.Lines; CurrentLines=$lines.Count; AddedLines=$added.Count}
    }
    $whitespace = @(git -c core.safecrlf=false diff --check -- KEYWORD_QUICK_SELECT EXAM_VOCABULARY.md 2>$null)
    if ($LASTEXITCODE -ne 0) { $issues.Add(@{Check='DiffWhitespace'; Detail=($whitespace -join "`n")}) }
} finally { Pop-Location }

$sourceUnchanged = 0
foreach ($source in $baseline.Sources) {
    if ((Get-FileHash -LiteralPath $source.Path -Algorithm SHA256).Hash -eq $source.SHA256) { $sourceUnchanged++ }
    else { $issues.Add(@{Check='SourceChanged'; File=$source.Path}) }
}

$quickText = (@($targets | Where-Object Name -ne 'EXAM_VOCABULARY.md' | ForEach-Object {[IO.File]::ReadAllText($_.FullName,$utf8)})) -join "`n"
$vocabText = [IO.File]::ReadAllText((Join-Path $taskRoot 'EXAM_VOCABULARY.md'),$utf8)
$terms = @('Agent Squad','CozyCo','Acceptable Use Policy','AWS Signer','EC2 Rescue',
    'DDoS Simulation','Regain Access','Network Access Analyzer','cfn-hup','LightGBM',
    'Serial Console','Service Connect','Data Automation','CloudWatch RUM','Augmented AI','DNSSEC','Tag Editor')
$coverage = foreach ($term in $terms) {
    $quick = [regex]::Matches($quickText,[regex]::Escape($term),'IgnoreCase').Count
    $vocab = [regex]::Matches($vocabText,[regex]::Escape($term),'IgnoreCase').Count
    if (-not $quick -or -not $vocab) { $issues.Add(@{Check='Coverage'; Term=$term; Quick=$quick; Vocabulary=$vocab}) }
    [pscustomobject]@{Term=$term; Quick=$quick; Vocabulary=$vocab}
}
$part8 = [regex]::Match($vocabText,'(?ms)^## Ph\u1ea7n 8:.*$').Value
$entries = @([regex]::Matches($part8,'(?m)^\| \*\*(.*?)\*\* \|') | ForEach-Object {$_.Groups[1].Value})
$duplicates = @($entries | Group-Object | Where-Object Count -gt 1)
if ($duplicates.Count) { $issues.Add(@{Check='DuplicateNewVocabulary'; Detail=($duplicates.Name -join ', ')}) }
if ($entries.Count -eq 0) { $issues.Add(@{Check='VocabularySection'; Detail='No new entries found'}) }
$limits = [ordered]@{SQS='1 MiB'; LambdaAsync='1 MB'; S3='50 TB'; GP3='80,000 IOPS'; BedrockLegacy='Agents Classic'}
$updates = [IO.File]::ReadAllText((Join-Path $taskRoot 'KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md'),$utf8)
foreach ($topic in $limits.Keys) {
    if (-not $updates.Contains($limits[$topic])) { $issues.Add(@{Check='PreservedLimit'; Detail=$topic}) }
}

$result = [ordered]@{
    CheckedAt=(Get-Date).ToString('o'); Passed=($issues.Count -eq 0);
    TargetFiles=$targets.Count; SourceFilesUnchanged=$sourceUnchanged;
    InternalLinksChecked=$linkCount; DistinctSourceDocumentsLinked=$sourceLinks.Count;
    CodeBlocks=$fenceCount; AddedTableLinesChecked=$newTableRows;
    NewVocabularyEntries=$entries.Count; KeywordCoverage=$coverage; FileChanges=$fileStats;
    Checks='UTF8, existing link targets, fences, added table columns/currency, scoped diff whitespace, source hashes, terms';
    Limits='No live AWS calls; no full KaTeX/Mermaid rendering; local fragment anchors not comprehensively validated';
    Errors=@($issues.ToArray())
}
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'quick-select-sync-verification.json'),($result | ConvertTo-Json -Depth 7),[Text.UTF8Encoding]::new($false))
[pscustomobject]@{Passed=$result.Passed; TargetFiles=$result.TargetFiles; SourcesUnchanged=$sourceUnchanged;
    InternalLinks=$linkCount; SourceDocsLinked=$sourceLinks.Count; CodeBlocks=$fenceCount;
    AddedTableLines=$newTableRows; NewVocabularyEntries=$entries.Count; Errors=$issues.Count} | Format-List
$issues | ForEach-Object { [pscustomobject]$_ } | Format-List
if ($issues.Count) { exit 1 }
