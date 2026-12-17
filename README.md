# Skill Library

> Set up my personal Skill Library using this repository. Find my existing library or help me choose a folder. Show me where this agent will find it next time.

Keep reusable agent skills in one folder and copy selected skills into individual projects. Two Markdown management skills handle setup and fetch. Give your agent this repository URL, a downloaded copy, or the management bundles. It needs permission to inspect and copy complete folders. Local setup needs no terminal, network, plugin or dedicated runtime.

| Your environment | What setup offers |
| --- | --- |
| One agent with native skills | Management skills in its verified discovery directory, library alongside its configuration |
| Several agents | Private management copies pointing to one shared library |
| Workspace files only | Local management copies you open by exact path |

## Organize your collection

A flat library can contain `code-review/SKILL.md` directly at the root. A research team might use `Literature/Methods/evidence-review/SKILL.md`; a developer might choose `Frontend/Accessibility/form-audit/SKILL.md`. Use your own names, languages and depth. The portable [library descriptor](LIBRARY.md) names the navigation index and provenance catalog.

Ask “Which skills would help with accessible forms?” to get recommendations. Ask “Fetch the reviewed form-audit skill into this project” to install a complete independent copy. A skill may have its own runtime or harness requirements. Management instructions rely on the agent's filesystem tools and permissions.

Fetch creates the harness's recognized project skills folder if it is missing, then copies the selected bundle into it. It offers a fallback folder only when it cannot verify a project skills path for the active harness.

See [agent setup and manual installation](docs/AGENT_SETUP.md), [library conventions](docs/CONVENTIONS.md), [security](SECURITY.md) and [release history](CHANGELOG.md). Progressive navigation and fresh-agent walk tests draw on [ICM Architect](https://github.com/RinDig/icm-architect). The project distributes its own management skills under the [MIT license](LICENSE).
