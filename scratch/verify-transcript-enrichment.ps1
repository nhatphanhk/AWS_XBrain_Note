param([switch]$PassThru)

$ErrorActionPreference = 'Stop'
$taskRoot = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$serviceRoot = Join-Path $taskRoot 'AWS_Services'
$strictUtf8 = [Text.UTF8Encoding]::new($false, $true)
$issues = [Collections.Generic.List[object]]::new()
$warnings = [Collections.Generic.List[object]]::new()

# Explicit file scope of waves 2-5; wave 1 is preserved, with one shared DEA file.
$waveFiles = [ordered]@{
    '2' = @(
        'Security/Security_Detection_Response_Services.md',
        'Security/Network_Security_WAF_Shield_Firewall.md',
        'Security/Data_Protection_Secrets_Certificates.md',
        'KMS_Security_Encryption.md',
        'Security/Identity_Federation_Access_Control_Advanced.md',
        'IAM_Identity_and_Access_Management.md',
        'Security/GenAI_ML_Security_Governance.md'
    )
    '3' = @(
        'Development_and_Operations/Developer_SDK_Serverless_Dev.md',
        'Development_and_Operations/CloudOps_Operations_Automation.md',
        'Development_and_Operations/DevOps_Deployment_Strategies_Advanced.md',
        'CI_CD_Developer_Tools.md', 'CloudFormation_Systems_Manager.md',
        'Other_Services_Deployment_Management.md',
        'Development_and_Operations/Observability_XRay_OpenTelemetry_AppSignals.md',
        'Development_and_Operations/Resilience_Testing_FIS_ResilienceHub.md',
        'Lambda_Serverless_Architecture.md', 'APIGateway_Cognito_StepFunctions.md',
        'DynamoDB_NoSQL_Databases.md', 'CloudWatch_CloudTrail_Observability.md'
    )
    '4' = @(
        'Enterprise_Architecture/Hybrid_Advanced_Networking.md',
        'Enterprise_Architecture/Multi_Account_Governance_ControlTower.md',
        'Enterprise_Architecture/Migration_Modernization_Strategy.md',
        'Disaster_Recovery_Migration.md', 'ECS_Fargate_Containers.md',
        'ELB_and_ASG_High_Availability.md', 'Cost_Optimization_Database_Migration.md'
    )
    '5' = @(
        'Data_Engineering/Data_Engineering_Fundamentals.md',
        'Data_Engineering/Data_Governance_DataZone_UnifiedStudio.md',
        'Data_Engineering/EMR_Spark_MWAA_Orchestration.md',
        'Data_Engineering/GenAI_RAG_VectorStores_SageMaker_Data.md',
        'Data_Engineering/Glue_LakeFormation_Athena_Iceberg.md',
        'Data_Engineering/OpenSearch_QuickSight_BI_Analytics.md',
        'Data_Engineering/RealTime_Streaming_Kinesis_MSK_Flink.md',
        'Data_Engineering/Redshift_Data_Warehouse_DeepDive.md',
        'Analytics_Big_Data_Services.md'
    )
}
$waveResults = foreach ($wave in $waveFiles.Keys) {
    foreach ($relative in $waveFiles[$wave]) {
        $path = Join-Path $serviceRoot $relative
        if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
            $issues.Add(@{Check='WaveFile'; File=$relative; Detail='Missing file'})
            continue
        }
        $body = [IO.File]::ReadAllText($path, $strictUtf8)
        if ($body -notmatch '\*\*Ngu\u1ed3n:\*\*') {
            $issues.Add(@{Check='Provenance'; File=$relative; Detail='Missing course reference'})
        }
        [pscustomobject]@{ Wave=$wave; File=$relative; Lines=($body -split '\r?\n').Count }
    }
}

$serviceFiles = @(Get-ChildItem -LiteralPath $serviceRoot -Recurse -File -Filter '*.md')
$linkCount = 0
$fenceCount = 0
$mermaidCount = 0
foreach ($file in $serviceFiles) {
    try { $body = [IO.File]::ReadAllText($file.FullName, $strictUtf8) }
    catch {
        $issues.Add(@{Check='UTF8'; File=$file.FullName; Detail=$_.Exception.Message})
        continue
    }
    $lines = $body -split '\r?\n'
    $fence = $null
    $block = [Collections.Generic.List[string]]::new()
    $prose = [Collections.Generic.List[string]]::new()
    for ($i=0; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]
        if ($line -match '^\s*(`{3,}|~{3,})(.*)$') {
            $marker = $Matches[1]
            $info = $Matches[2].Trim()
            if ($null -eq $fence) {
                $fence = @{Marker=$marker; Info=$info; Line=($i+1)}
                $block.Clear()
                $fenceCount++
            } elseif ($marker[0] -eq $fence.Marker[0] -and $marker.Length -ge $fence.Marker.Length -and $info -eq '') {
                if ($fence.Info -eq 'mermaid') {
                    $mermaidCount++
                    # Lexical delimiter check only, not a Mermaid renderer/parser.
                    $diagram = (($block -join "`n") -replace '"[^"\r\n]*"', '') -replace '(?m)%%.*$', ''
                    $stack = [Collections.Generic.Stack[char]]::new()
                    $pairs = @{')'='('; ']'='['; '}'='{'}
                    foreach ($ch in $diagram.ToCharArray()) {
                        if ('([{'.Contains([string]$ch)) { $stack.Push($ch) }
                        elseif ($pairs.ContainsKey([string]$ch)) {
                            if ($stack.Count -eq 0 -or $stack.Pop() -ne $pairs[[string]$ch]) {
                                $warnings.Add(@{Check='MermaidDelimiters'; File=$file.Name; Line=$fence.Line})
                                break
                            }
                        }
                    }
                    if ($stack.Count -gt 0) { $warnings.Add(@{Check='MermaidDelimiters'; File=$file.Name; Line=$fence.Line}) }
                }
                $fence = $null
            } else { $block.Add($line) }
            continue
        }
        if ($null -ne $fence) { $block.Add($line); continue }
        $prose.Add($line)
        foreach ($match in [regex]::Matches($line, '(?<!!)\[[^\]\r\n]*\]\((?<dest><[^>]+>|[^)\r\n]+)\)')) {
            $dest = $match.Groups['dest'].Value.Trim().Trim('<','>')
            if ($dest -match '^[a-zA-Z][a-zA-Z0-9+.-]*:' -or $dest.StartsWith('#')) { continue }
            $dest = [Uri]::UnescapeDataString(($dest -split '#',2)[0])
            if ([string]::IsNullOrWhiteSpace($dest)) { continue }
            $linkCount++
            $target = [IO.Path]::GetFullPath((Join-Path $file.DirectoryName $dest))
            if (-not (Test-Path -LiteralPath $target)) {
                $issues.Add(@{Check='InternalLink'; File=$file.Name; Line=($i+1); Detail=$dest})
            }
        }
    }
    if ($null -ne $fence) { $issues.Add(@{Check='CodeFence'; File=$file.Name; Line=$fence.Line}) }
}

# The plan's originally scarce terms, including preserved wave-1 terms.
$allText = ($serviceFiles | ForEach-Object { [IO.File]::ReadAllText($_.FullName, $strictUtf8) }) -join "`n"
$terms = @('Agent Squad','CozyCo','Acceptable Use Policy','AWS Signer','EC2 Rescue',
    'DDoS Simulation','Regain Access','Network Access Analyzer','cfn-hup','LightGBM',
    'Serial Console','Service Connect','Data Automation','CloudWatch RUM','Augmented AI','DNSSEC','Tag Editor')
$coverage = foreach ($term in $terms) {
    $count = [regex]::Matches($allText, [regex]::Escape($term), 'IgnoreCase').Count
    if ($count -eq 0) { $issues.Add(@{Check='Keyword'; Detail=$term}) }
    [pscustomobject]@{Term=$term; Matches=$count}
}

# Parse only JSON blocks in the new KMS/IAM sections, not pseudocode in older labs.
$jsonBlocksChecked = 0
$newSectionsChecked = 0
foreach ($row in $waveResults) {
    $body = [IO.File]::ReadAllText((Join-Path $serviceRoot $row.File), $strictUtf8)
    foreach ($match in [regex]::Matches($body, '(?ms)^\*\*Ngu\u1ed3n:\*\*.*?(?=^## \d+\.|\z)')) {
        $newSectionsChecked++
        $plain = [regex]::Replace($match.Value, '(?ms)^```[^\r\n]*\r?\n.*?^```\s*$', '')
        $plain = [regex]::Replace($plain, '`[^`\r\n]*`', '')
        if ($plain -match '(?<!\\)\$\d') {
            $issues.Add(@{Check='UnescapedCurrency'; File=$row.File})
        }
        if (([regex]::Matches($plain, '(?<!\\)\$').Count % 2) -ne 0) {
            $issues.Add(@{Check='DollarBalance'; File=$row.File})
        }
    }
}
foreach ($relative in @('KMS_Security_Encryption.md','IAM_Identity_and_Access_Management.md')) {
    $body = [IO.File]::ReadAllText((Join-Path $serviceRoot $relative), $strictUtf8)
    $section = [regex]::Match($body, '(?ms)^## 8\..*?(?=^## 9\.)').Value
    foreach ($match in [regex]::Matches($section, '(?ms)^```json\s*\r?\n(.*?)^```\s*$')) {
        try { $null = ConvertFrom-Json -InputObject $match.Groups[1].Value; $jsonBlocksChecked++ }
        catch { $issues.Add(@{Check='JSON'; File=$relative; Detail=$_.Exception.Message}) }
    }
}

$updatePath = 'KEYWORD_QUICK_SELECT/15_SERVICE_UPDATES_2024_2026.md'
$updateBody = [IO.File]::ReadAllText((Join-Path $taskRoot $updatePath), $strictUtf8)
$regressionPatterns = [ordered]@{
    SQS='1 MiB'; LambdaAsync='1 MB'; EventBridge='EventBridge'; S3='50 TB';
    GP3='80,000 IOPS'; BedrockLegacy='Agents Classic'; Quick='Quick'; Kiro='Kiro'
}
$regression = foreach ($name in $regressionPatterns.Keys) {
    $referenceText = if ($name -in @('Quick','Kiro')) { $allText } else { $updateBody }
    $found = $referenceText.Contains($regressionPatterns[$name])
    if (-not $found) { $issues.Add(@{Check='ServiceUpdate'; Detail=$name}) }
    [pscustomobject]@{Topic=$name; Preserved=$found}
}
Push-Location $taskRoot
try {
    $updateDiff = @(git diff -- $updatePath)
    if ($updateDiff.Count -ne 0) { $issues.Add(@{Check='ServiceUpdate'; Detail='Reference file changed'}) }
    $scopedPaths = @($waveResults | ForEach-Object { 'AWS_Services/'+$_.File }) + @('AWS_Services/README.md','AWS_Services/_KNOWLEDGE_MAP.md')
    $diffCheck = @(git -c core.safecrlf=false diff --check -- $scopedPaths 2>$null)
    $diffExit = $LASTEXITCODE
    if ($diffExit -ne 0) { $issues.Add(@{Check='DiffWhitespace'; Detail=($diffCheck -join "`n")}) }
} finally { Pop-Location }

$inventory = @(Get-ChildItem -LiteralPath (Join-Path $taskRoot 'AWS_Resources') -Directory -Filter '*_transcripts' | ForEach-Object {
    [pscustomobject]@{Course=$_.Name; Files=@(Get-ChildItem -LiteralPath $_.FullName -Recurse -File -Filter '*.md').Count}
})
$result = [ordered]@{
    CheckedAt=(Get-Date).ToString('o'); ServiceFiles=$serviceFiles.Count;
    WaveFiles=$waveResults; InternalLinks=$linkCount; CodeBlocks=$fenceCount;
    MermaidBlocks=$mermaidCount; MermaidCheck='Lexical delimiters only; no render';
    JSONBlocksChecked=$jsonBlocksChecked; NewProvenanceSectionsChecked=$newSectionsChecked;
    KeywordCoverage=$coverage;
    UpdateReferenceSHA256=(Get-FileHash -LiteralPath (Join-Path $taskRoot $updatePath) -Algorithm SHA256).Hash;
    UpdateChecks=$regression; SourceInventory=$inventory;
    Errors=@($issues.ToArray()); Warnings=@($warnings.ToArray()); Passed=($issues.Count -eq 0)
}
$outputPath = Join-Path $PSScriptRoot 'transcript-enrichment-verification.json'
[IO.File]::WriteAllText($outputPath, ($result | ConvertTo-Json -Depth 8), [Text.UTF8Encoding]::new($false))
if ($PassThru) { $result | ConvertTo-Json -Depth 8 }
else {
    [pscustomobject]@{Passed=$result.Passed; ServiceFiles=$result.ServiceFiles; WaveFiles=@($waveResults).Count;
        InternalLinks=$linkCount; CodeBlocks=$fenceCount; JSONBlocks=$jsonBlocksChecked;
        Errors=$issues.Count; Warnings=$warnings.Count; Output=$outputPath} | Format-List
    $issues | Format-List
    $warnings | Format-List
}
if ($issues.Count -gt 0) { exit 1 }
