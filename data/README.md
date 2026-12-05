# Starfield Console Commands: data files

This folder holds the data behind [Starfield Console Commands](https://taosecurity.github.io/starfield-console-commands/) as plain files that scripts and AI tools can read.

The page lists every command in the game's own command table, grouped by topic. The files below hold the same list, sorted by command name.

The data was read from Starfield game version 1.16.244.0.

## Files

- `commands.json` and `commands.csv` hold every command the page lists (1,526 rows).

The JSON file is one object with the keys `game_version`, `generated` (the date the files were made), `source` (the page address), `fields` (a one-sentence description of every field) and `rows` (the list of records). The CSV file holds the same rows in UTF-8 with a header row.

Where a field is a list, the JSON file holds a real list. The CSV file joins the values with a semicolon and a space (`; `), and splitting the cell on that text recovers the list.

Yes-or-no fields appear as `true` or `false` in the JSON files and as the text `true` or `false` in the CSV files. A value that does not apply appears as an empty string (or an empty list) in the JSON files and as an empty cell in the CSV files.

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

Only command names, help text and examples are included. No game code or game files are in this folder.

## License

The data is released under the MIT License. The full text is in the LICENSE file at https://github.com/taosecurity/starfield-console-commands/blob/main/LICENSE.
