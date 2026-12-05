# Starfield Console Commands: data files

This folder holds the data behind [Starfield Console Commands](https://taosecurity.github.io/starfield-console-commands/) as plain files that scripts and AI tools can read.

The page lists every command in the game's own command table, grouped by topic. The files below hold the same list, sorted by command name.

The data was read from Starfield game version 1.16.244.0.

## Files

- `commands.json` and `commands.csv` hold every command the page lists (1,526 rows).

The JSON files are one object with the keys `game_version`, `generated` (the date the files were made), `source` (the page address), `fields` (a one-sentence description of every field) and `rows` (the list of records). The CSV files hold the same rows in UTF-8 with a header row. Where a field is a list, the CSV joins its values with a semicolon and a space (`; `).

## Every command the page lists

Each row is one command. The names and help text are the game's own and include leftovers from older Bethesda games, so some commands do nothing in Starfield.

| Field | Meaning |
| --- | --- |
| `name` | The command's full name, as the game's command table spells it. |
| `short` | The command's short form, such as tgm for ToggleGodMode. It is empty when the command has none. |
| `kind` | Either console (a command meant for the console) or script (an older script command, mostly used in Creation Kit conditions). |
| `topic` | The topic group the page files the command under. |
| `most_common` | True when the page also lists the command in its Most commonly used group. |
| `needs_target` | True when the command works on a selected reference, so you click an object or person first or type a prefix such as player. |
| `parameters` | The command's parameters in order. A name in angle brackets is required and a name in square brackets is optional. |
| `help` | The game's own help text for the command. |
| `example` | An example line the page shows for the command. The examples were not run in the game. |

## Notes

Commands added by SFSE plugins are not included.

The `parameters` field is a list in the JSON file. In the CSV file its values are joined with a semicolon and a space.

Only command names, help text and examples are included. No game code or game files are in this folder.

## License

These files are released under the MIT License, the same license as the rest of this repository (see the LICENSE file in the repository root).
