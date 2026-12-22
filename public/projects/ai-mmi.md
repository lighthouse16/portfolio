# AI-mmi

Production migration and backend modernization for an AI-assisted study and mobility platform.

- **Context:** Wealthskey project · Production Engineering · Applied AI · 2026
- **Live website:** https://ai-mmi.com/en
- **Case study:** https://haidangtrih.me/projects/ai-mmi/

## Evidence
- **Cloudways → Bluehost:** Historical production hosting migration completed with cross-engine database compatibility validated across MariaDB 10.11 and MySQL 5.7-compatible hosting.
- **+14.3 pp** Language identification accuracy on a 42-sample exploratory benchmark across seven languages (Qwen 42/42 vs Whisper 36/42; evaluation only, not deployed in production).

## Product
- **The challenge:** Moving an existing customer-facing application between hosting environments required reconciling database engine differences without disrupting study, migration or advisory workflows.
- **My contribution:** Handled the infrastructure migration, cross-engine compatibility checks, controlled release process and exploratory multilingual voice AI evaluation (staged separately from the historical migration).

## Engineering decisions
- **Cross-engine data integrity:** A clean SQL import does not guarantee identical behavior across database engines. Compared MariaDB 10.11 against a MySQL 5.7-compatible target to preserve validation invariants and verify existing application behavior on both engines before cutover.
- **Recoverable production releases:** Separated the historical hosting cutover from later staged modernization. Used isolated rehearsal, artifact validation, staged swaps, post-cutover checks and a recoverable rollback path so release issues could be reversed safely.
- **Multilingual AI evaluation and integration:** Evaluated speech language-identification models to distinguish Cantonese from Mandarin in an existing voice-chat workflow, informing provider selection. Added bounded concurrency, cost safeguards and kill switches for controlled staging pilots; final voice rollout remains staged.

## Migration flow
Source hosting → Isolated compatibility rehearsal → Destination hosting → Post-cutover validation → Accepted release.

If post-cutover validation fails, a conditional rollback path returns traffic to the recoverable prior state. Later voice AI and release-stack modernization are tracked separately on staging.

## Tech Stack
PHP, Laravel, MariaDB, MySQL, Linux, Git.
