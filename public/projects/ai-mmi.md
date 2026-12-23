# AI-mmi

Production migration and backend modernization for an AI-assisted study and mobility platform.

- **Context:** Wealthskey project · Production Engineering · Applied AI · 2026
- **Live website:** https://ai-mmi.com/en
- **Case study:** https://haidangtrih.me/projects/ai-mmi/

## Results
- **Cloudways → Bluehost:** Production migration completed with cross-engine database compatibility validated across MariaDB 10.11 and MySQL 5.7-compatible hosting.
- **+14.3 pp:** Higher language identification accuracy (Comparative benchmark · Qwen vs. Whisper · 42 speech samples across 7 languages).

## Product
- **The problem:** Moving a live application between hosting environments required reconciling database engine differences without disrupting study, migration or advisory workflows.
- **The solution:** Handled the production migration, cross-engine compatibility checks, controlled cutover and recoverable releases. Separately evaluated multilingual speech models for the voice-chat workflow.

## Engineering decisions
AI-mmi is an existing commercial platform at Wealthskey. My work focused on the production migration, database compatibility, release reliability and multilingual AI evaluation.

- **Cross-engine data integrity:** A clean SQL import does not guarantee identical behavior across database engines. Compared MariaDB 10.11 against a MySQL 5.7-compatible target to preserve validation invariants and verify key workflows on both engines before cutover.
- **Recoverable production releases:** Used isolated rehearsal, artifact validation, staged swaps, post-cutover checks and a recoverable rollback path so release issues could be reversed safely.
- **Multilingual AI evaluation and integration:** Evaluated speech language-identification models to distinguish Cantonese from Mandarin in an existing voice-chat workflow, informing provider selection. Added bounded concurrency, cost safeguards and kill switches for controlled staging pilots; the voice integration remains staged.

## Migration flow
Source hosting → Isolated rehearsal → Destination hosting → Post-cutover checks → Accepted release.

Production hosting migration with a post-cutover validation gate and conditional rollback path.

## Tech Stack
PHP, Laravel, MariaDB, MySQL, Linux, Git.
