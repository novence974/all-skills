# ldraw-reference

## Subskills

Read the one that matches your task:

- commands: Every ./ldraw-agent command with its options, generated from the argument parser: core commands (flex, review, examples, knowledge, technic, vehicle, doctor, search, dimensions, part, colours, finalize, build, validate, render) and specialist commands (discover, spaceship, manual, mechanism, catalog, design, part-board, index, spec, sections, study, extract, matrix, profiles, inspect, bom, compare-bom, snap, connectors, cad-check, glb). Use when looking up a command's exact flags or global options such as --library and --shadow.
- cli-contracts: CLI and output contracts: setup, review artifacts and failure behaviour, construction manuals (manual prepare/export), reviewed real-set submodels, mechanism studies, discovery and inspection, studying and extracting complex references, generating from a plan, individual checks and exports, the automation contract (JSON output, exit codes), knowledge retrieval and registering examples. Use when scripting the toolkit, interpreting a command's output files or exit codes, or using a specialist workflow beyond build and review.
- ldraw-format: LDraw records, transforms and specification sources: line types 0-5 syntax, transform matrices and coordinates, colours, MPD structure (0 FILE, 0 NOFILE), BFC and other metadata, dimensions and origins, and where each rule is in the bundled specification PDF. Use when reading or checking an .ldr or .mpd file by hand or reasoning about rotations, colours or MPD sections.
- connectors-and-snapping: Connector evidence and snapping: LDCad shadow-library connectors loaded through pyldraw3, discovering and previewing connector IDs and occupancy, snap and connectors commands, applying a snap to an MPD copy, interpreting collisions, and measured wheel assemblies. Use when a placement needs a connector that on, under or join do not cover, or when diagnosing why parts do or do not connect.

## Examples

For a misplaced stud, consult the connector definitions before checking the model’s coordinate units.
