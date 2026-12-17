---
name: setup-skill-library
description: Create or adopt a personal Skill Library, connect it to an agent, import complete skills, and maintain its indexes and provenance. Use for initial setup, relocation or reorganization.
---

# Set up a Skill Library

Start from a local checkout, downloaded management folder or authorized repository URL. Offline, work entirely from the supplied files. Inspect the workspace, filesystem capabilities, persistence and documented discovery locations before proposing writes. Follow [library discovery](references/DISCOVERY.md) before choosing a new root.

Prefer the person's selected location. For one harness, offer a library alongside its verified skills and plugins directories, outside automatic discovery. For several harnesses, offer one accessible shared folder. In a restricted workspace, use a writable folder there and explain its persistence limits. Report a read-only environment before making changes. Preview significant changes and obtain approval. Ask about organization only when needed. Start empty unless categories were requested.

## Create or adopt

Create missing starter files only. For a new library write LIBRARY.md with YAML frontmatter containing three lines, `format: 1`, `index: INDEX.md`, and `catalog: CATALOG.md`, enclosed by `---` delimiters. Start the index with a short purpose and the catalog with columns ID, Skill, Library path, Source and revision, License, Review status. Folder names, depth, notes, tags and additional columns belong to the owner. A legacy library works in place. Offer the descriptor as an additive migration after preview and backup. Preserve existing IDs, reviews, notes and paths.

## Connect the agent

Install complete setup and fetch folders into a verified native skill directory only with permission. Otherwise offer private workspace copies outside the collected library, for example `.skill-library/management/`. Supply the exact local SKILL.md path to open. If only setup was supplied, initialize the library and identify the missing fetch bundle. Compare before copying. Skip identical files and preview conflicts, preserving local edits and registrations on updates.

With permission, store the validated absolute library path in each private installed copy's references/LOCATION.md. For persistent awareness offer a separately approved edit to a documented instruction file. Show the exact diff: a section bounded by `<!-- skill-library:start -->` and `<!-- skill-library:end -->` directing the agent to the installed fetch skill for relevant requests. Preserve unrelated text, skip an identical block, and ask about ambiguous markers or edited content. Never invent a global config location. If persistence is unavailable, give the explicit path for next session. Distinguish files copied, pointer resolved and actual discovery seen in a fresh session.

## Maintain

Read back the contract, both registration targets, index links and any edited managed section. On a second setup, compare the requested state and skip existing matches. Report the chosen library, management paths, how to invoke fetch, session restart requirements if known, and any writes or verification steps that failed.

Use the [maintenance workflow](references/WORKFLOW.md) for import, review, category moves and recovery. Revalidate roots and register the same library for each additional harness. Uninstall only explicitly selected management copies, local pointers and the approved managed block after inspecting local edits. Preserve the library and project installations.
