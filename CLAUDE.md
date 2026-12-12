# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A Vietnamese-language AWS certification knowledge base (mostly Markdown). There is no application, package manager, build system, or test suite. The "code" is study notes, practice-exam files, and a few PowerShell and JavaScript helpers. Most content is derived from Udemy course transcripts, so write in technical Vietnamese and keep English AWS service names, CLI commands, IAM/IaC snippets, and parameter names unchanged.

## Commands

No build, lint, or unit-test commands exist. Verification is done with PowerShell scripts, run from the repo root (`N:\AWS_XBrain_Note`):

- **Validate the service guides** (internal links, code fences, Mermaid delimiters, UTF-8, JSON fragments):
  `powershell -NoProfile -ExecutionPolicy Bypass -File .\scratch\verify-transcript-enrichment.ps1`
  Passes on a clean tree (0 errors / 0 warnings at last run). It rewrites the tracked `scratch/transcript-enrichment-verification.json`, so `git checkout` that file if you only wanted the check.
- **Check KEYWORD_QUICK_SELECT / EXAM_VOCABULARY sync**: `powershell -NoProfile -ExecutionPolicy Bypass -File .\scratch\verify-quick-select-sync.ps1`
  It only inspects *uncommitted* changes to those files. On a clean tree it reports `TargetChanged` for all 19 targets; that is expected, not a broken link. Run it after editing, before committing. It also rewrites `scratch/quick-select-sync-verification.json`.
- **Format a raw Udemy practice exam**: `cd Practices_Test` then `powershell -ExecutionPolicy Bypass -File .\tools\format_practice_test.ps1 -InputFile .\udemy_pt1.md`. This overwrites the input (creating `.bak`) unless `-OutputFile` is given. Use `-MetaFile` for a per-exam metadata JSON; otherwise it falls back to `tools/config_template.json`. It expects 65 questions per exam and warns otherwise.
- **Known broken helpers**: `scratch/search_topics.ps1` reads `scratch/all_questions.csv`, which is not in the repo. `Practices_Test/tools/generate_cloud_mentor_metadata.ps1` points at `Practices_Test\Cloud_Mentor\pt_N.md`, but the files now live under `Cloud_Mentor\saa\` and `Cloud_Mentor\sap\`. Fix paths before relying on either.
- **Chrome extension** (`udemy-transcript-extension/`, Manifest V3, no build step): load the folder unpacked in Chrome. It downloads transcripts from enrolled Udemy courses into Markdown/TXT/VTT/SRT.

## Architecture (big picture)

- **`AWS_Resources/`** – Read-only source. Raw transcripts from ~10 course folders (about 2,900 files), grouped by course and section. Do not edit. Several filenames contain special characters and must be quoted in shell commands.
- **`AWS_Services/`** – Topic deep-dives, one file per AWS service area (plus `Data_Engineering/`, `Security/`, `AI_ML/`, `Development_and_Operations/`, `Enterprise_Architecture/` subfolders). Each guide follows the same 8-part layout described in the root README (overview, core concepts with Mermaid, real architecture, integration matrix, ecosystem comparison, pricing/FinOps, troubleshooting, summary with self-check questions). `README.md` maps the guides to the 12 certification paths; `_KNOWLEDGE_MAP.md` is the scenario → document index.
- **`Lesson_Notes/`** – 27 section-by-section lesson notes (03–32) that follow the SAA-C03 course order.
- **`Practices_Test/`** – Practice exams in three sources: `Cloud_Mentor/`, `Dojo/` (Tutorials Dojo), `Udemy/`. Each question has an ID such as `TD-Set1 Q59`, `CM-PT3 Q45`, or `U-PT1 Q41`. The guides cite these IDs, so the IDs must match the question text. `tools/` holds the formatter and its metadata.
- **`KEYWORD_QUICK_SELECT/`** – Exam "reflex" tables (`00_MASTER_REFLEX.md`, `10_TRAPS.md`, one file per domain). They link back to the guides.
- **Root files** – `README.md` (navigation and roadmap), `GLOSSARY.md`, `EXAM_VOCABULARY.md`, and `Note SAA.pdf`. `implementation_plan.md` and `walkthrough.md` are change records from earlier agent sessions, not sources; they reference a different tool's paths.

Cross-references are dense. A rename or move affects links in the root README, `AWS_Services/README.md`, `_KNOWLEDGE_MAP.md`, and `KEYWORD_QUICK_SELECT/`. It also affects the hard-coded file lists in `verify-transcript-enrichment.ps1`, so update those too.

## Content conventions

- Use Vietnamese prose with English technical terms kept as-is (see `README.md` §7). Keep the course attribution (`**Nguồn:**` line) on guides, which the verification script checks for.
- Keep two kinds of content separate: material from the lecture, and added real-world or official-doc material (AWS docs, whitepapers).
- IAM examples follow least privilege. Do not use `"Action": "*"` or `"Resource": "*"` unless the example is demonstrating a misconfiguration.
- Escape currency as `\$` outside code blocks, so KaTeX does not treat `$...$` as math.
- Diagrams are ```mermaid fences. Do not add a second copy of a diagram that already exists in the same guide.
- Files are UTF-8 without BOM. Windows PowerShell 5.1 `Get-Content` defaults to a legacy code page, so read and write with an explicit UTF-8 encoding (the scripts use `[IO.File]::ReadAllText` with `UTF8Encoding`).
- Commit messages use short prefixes such as `docs:` and `feat:`, as in the existing history.
