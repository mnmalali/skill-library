---
name: fetch-skill-library
description: Find relevant skills by task, project, name or catalog ID in a personal Skill Library. Recommend candidates or copy selected reviewed bundles into an authorized project.
---

# Fetch from a Skill Library

Resolve and validate the root with [library discovery](references/DISCOVERY.md). Read the configured index, relevant child indexes, then candidate descriptions. Look up only relevant catalog rows where possible. Exclude management folders, registrations and project installation records. If an index is stale or incomplete, search within the validated root for catalog matches and skill descriptions, limiting each pass to 100 entries. Report the scope if more remain. Respect containment throughout.

For exact names or IDs, resolve a unique reviewed candidate. For task or project requests, give focused reasons and obtain a selection before installing. Distinguish same-name bundles by ID, source and revision. Check every selected skill's runtime, plugin, tool, network and harness needs. Report missing requirements before proceeding. Read [the copy and review workflow](references/WORKFLOW.md) before installation.

Use the explicitly selected project (including a monorepo subproject) or confirm the active workspace. Use a verified native project skill directory when available. Otherwise agree on a project-local folder such as `.skill-library/skills/` and give the exact installed SKILL.md path for explicit reading. Never imply automatic discovery from a generic folder. Keep copies independent and install only the approved selections.
