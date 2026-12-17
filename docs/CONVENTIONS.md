# Library conventions

The directory containing LIBRARY.md is the portable root. Its required YAML fields are `format: 1`, `index` and `catalog`. The two paths resolve to distinct readable Markdown files within that root. Keep them relative so moving the whole folder preserves internal links. Optional body text, fields, catalog columns, tags and personal notes belong to the owner. A v0.2 root can keep its INDEX.md and CATALOG.md without adding a descriptor.

| Record | Responsibility |
| --- | --- |
| Index | Short descriptions and relative links to direct child skills or categories. Link to SKILL.md or a category index. A flat root links directly to skills. |
| Catalog | One stable ID per collected bundle, name, current root-relative path, source and revision, license, review status and review evidence. |
| Skill folder | Original SKILL.md with matching folder name, original metadata, assets, scripts, licenses and references. The files determine the content. |
| Local registration | One absolute root path in references/LOCATION.md in each installed management copy. Keep it private. |
| Project install record | One row per ID and destination outside skill discovery, in .skill-library/INSTALLED.md. |

Keep distinct same-name bundles in different parent folders. Preview moves, preserve a recovery copy, verify the complete bundle, and adjust only the affected indexes and catalog path. Preserve the ID and user notes. Reconcile stale records against actual files before installing. Review must match the exact tree. Preview repairs and obtain permission before editing records.

A folder name, space, language or category depth has no management meaning. Management copies, including the distribution's .management directory, are excluded from collected skills. Where a category has an index, navigate through it without requiring an index inside any skill bundle.

The two standalone skills each ship the same discovery reference. Change both copies together and compare their bytes before distribution.
