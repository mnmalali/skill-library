![Skill Library — a knight on horseback beside a castle under a ringed planet](docs/assets/skill-library-banner.png)

# Skill Library

Keep reusable AI agent skills in one collection and bring the ones you need into each project. A **skill** is a folder containing a `SKILL.md` file and any references, scripts, or assets its instructions depend on. This repository provides an empty library and two management skills: **Setup** organizes the collection, and **Fetch** finds and copies reviewed skills into a project.

## Quick start

Give your agent this repository URL or a downloaded copy, then ask:

> Set up my personal Skill Library using the setup skill in this repository. If I already have a library, use it. Show me how to find it again from a new session.

Your agent needs permission to read and copy folders. With a local copy, setup works offline and requires no terminal, plugin, or dedicated runtime. Several agents can point to the same library. If yours has no built-in skill discovery, open the setup instructions directly. [Setup skill](.management/setup-skill-library/SKILL.md) · [Manual installation](docs/AGENT_SETUP.md)

## From collection to project

Suppose you have a local skill called `form-audit`. Here’s how you might use it across projects.

| Task | Ask your agent |
| --- | --- |
| Add a skill | “Add this local `form-audit` folder to my library under Accessibility. Record its source and license.” |
| Find a skill | “Which skills in my library would help me check the signup form? Explain why each one fits.” |
| Install a reviewed skill | “Fetch the reviewed `form-audit` skill into this project and show me its installed path.” |

**Where does Fetch put it?** Fetch uses the active agent’s recognized project skills folder and creates that folder if it is missing. If the verified path is blocked, Fetch reports the problem. Only when it cannot verify a project skills path does it offer a fallback such as `.skill-library/skills/` and tell you which `SKILL.md` to open.

**What happens when a skill changes?** Each installation is a complete, independent copy. Editing the library leaves existing projects untouched. A changed bundle needs fresh review before installation, and replacing a different project copy requires approval. Individual skills may have their own tool or runtime requirements. [Fetch workflow](.management/fetch-skill-library/references/WORKFLOW.md) · [Security guidance](SECURITY.md)

## Library layout

A small library can keep skill folders at its root. A larger collection can use paths like `Research/Methods/evidence-review/`. Choose the names and depth that fit your work. Three files describe the starter collection:

| File | Purpose |
| --- | --- |
| [LIBRARY.md](LIBRARY.md) | Identifies the navigation index and provenance catalog. |
| [INDEX.md](INDEX.md) | Helps agents browse relevant categories and skill descriptions. |
| [CATALOG.md](CATALOG.md) | Tracks each skill’s stable ID, location, source, license, and review status. |

## Project information

[Library conventions](docs/CONVENTIONS.md) · [Validation](docs/VALIDATION.md) · [Contributing](CONTRIBUTING.md) · [Changelog](CHANGELOG.md) · [MIT license](LICENSE)

The library’s progressive navigation and fresh-agent walk tests draw on [ICM Architect](https://github.com/RinDig/icm-architect).
