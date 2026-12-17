# Agent setup

Open [setup-skill-library](../.management/setup-skill-library/SKILL.md) and ask it to set up your personal library. An agent can do this with file operations alone. You can also install manually:

1. Choose a shared persistent folder, a folder alongside a harness's configuration or a writable workspace. Copy the starter LIBRARY.md, INDEX.md and CATALOG.md into a new library. Adopt an existing v0.2 library in place.
2. Copy each complete folder from `.management/` into the harness's documented personal skill directory. Check the installed version's configuration. Without native discovery, use a private workspace management directory and open the desired SKILL.md explicitly.
3. In each private management bundle, create `references/LOCATION.md` containing only the absolute library path. Keep these pointers off shared repositories. Repeat for each harness using the same library.
4. For automatic reminders, authorize a short managed section in a supported instruction file pointing to fetch. Use the markers in the setup skill. Reopen a session and ask where the library is. Record whether it found the skill unaided or required an explicit path.

After relocation, validate the moved root and update each local pointer. To update management skills, compare complete folders and preserve local registrations and custom edits. To disconnect, remove only approved management copies, pointers and the managed instruction section. Existing project copies and the personal collection have independent lifetimes.
