---
name: fetch-skill-library
description: Find relevant skills by task, project, name or catalog ID in a personal Skill Library. Recommend candidates or copy selected reviewed bundles into an authorized project.
---

# Fetch from a Skill Library

Resolve and validate the root with [library discovery](references/DISCOVERY.md). Read the configured index, relevant child indexes, then candidate descriptions. Look up only relevant catalog rows where possible. Exclude management folders, registrations and project installation records. If an index is stale or incomplete, search within the validated root for catalog matches and skill descriptions, limiting each pass to 100 entries. Report the scope if more remain. Respect containment throughout.

For exact names or IDs, resolve a unique reviewed candidate. For task or project requests, give focused reasons and obtain a selection before installing. Distinguish same-name bundles by ID, source and revision. Check every selected skill's runtime, plugin, tool, network and harness needs. Report missing requirements before proceeding. Read [the copy and review workflow](references/WORKFLOW.md) before installation.

Use the explicitly selected project (including a monorepo subproject) or confirm the active workspace. Determine where the active harness looks for project skills from its trusted configuration or documentation, even if the directory does not exist yet.

- **Verified project skills path:** For an authorized install, validate the existing parent directories inside the selected project, create any missing directories at that path, and copy the complete reviewed bundle there. If the verified path is unsafe, obstructed or unwritable, report the blocker and stop.
- **No verified project skills path:** Agree on a project-local fallback such as `.skill-library/skills/`. Explain that the agent must read the installed skill explicitly.

Report the exact installed SKILL.md path in either case. A recommendation alone never creates a directory.
