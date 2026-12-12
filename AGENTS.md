# Repository Guidelines

## Project Structure

This repository contains Vietnamese AWS certification study material. Start with the root README and use the following directories when placing updates.

- `AWS_Services/` holds service deep dives organized by topic. Update its README and `_KNOWLEDGE_MAP.md` when navigation changes.
- `Certifications/`, `Lesson_Notes/`, and `KEYWORD_QUICK_SELECT/` hold exam roadmaps, lesson notes, and quick references. `Practices_Test/` holds exam practice material.
- `Hands_On/` contains labs. `AWS_Resources/` contains supporting resources and course transcripts.
- `udemy-transcript-extension/` contains the Chrome extension, with JavaScript in `src/` and packaged icons in `icons/`.

## Development and Verification

Preview Markdown in GitHub or an editor with Mermaid support. The study notes have no build step.

- Run `git diff --check` to catch whitespace errors in tracked changes.
- Run `powershell -NoProfile -File scratch/verify-quick-select-sync.ps1` from the root after editing quick references. Review its generated verification report.
- To try the extension locally, open `chrome://extensions`, enable Developer mode, and load `udemy-transcript-extension/` as an unpacked extension. Reload it and exercise the affected flow after JavaScript changes.

## Writing and Code Conventions

Use UTF-8 Markdown, descriptive Vietnamese headings, relative links, and language tags on fenced code blocks. Follow existing underscore-separated topic filenames such as `VPC_Networking.md`. Preserve established filenames and heading anchors or update inbound links alongside them. Match surrounding indentation in JavaScript, HTML, and CSS.

Check local links and anchors, preview changed Mermaid blocks and tables, and parse changed JSON examples with PowerShell's `ConvertFrom-Json`. Verify current quotas, Regional availability, prices, and exam codes against official AWS documentation. Check related quick references for conflicting values.

## Commits and Pull Requests

Recent commits favor short, descriptive subjects such as `docs: expand AWS exam vocabulary` and `feat: add AWS certified AI business strategist course transcripts`. Summarize the affected topics, link the issue when applicable, and report verification results. Include screenshots for visible extension changes.
