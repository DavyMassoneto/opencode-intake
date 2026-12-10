# Intake Project Structure

## Layout

```
opencode-intake/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── release.yml
├── biome/
├── docs/
│   ├── specification.md
│   ├── architecture.md
│   └── project-structure.md
├── src/
│   ├── approval/
│   ├── composition/
│   ├── guard/
│   ├── objective/
│   ├── run/
│   ├── step/
│   ├── task-store/
│   ├── tasks-tool/
│   ├── understanding/
│   ├── entry.ts
│   └── index.ts
├── tests/
│   ├── fixtures/
│   └── integration/
├── .gitignore
├── AGENTS.md
├── biome.json
├── CHANGELOG.md
├── cliff.toml
├── LICENSE
├── package.json
├── README.md
├── tsconfig.json
└── vitest.config.ts
```

| Path | Contents |
| --- | --- |
| `.github/workflows/` | The CI and release workflows. |
| `biome/` | The lint rules. |
| `docs/` | The project documentation. |
| `src/` | The source of the plugin. One folder per architecture element. |
| `src/entry.ts` | Declares the plugin. |
| `src/index.ts` | The public barrel. |
| `tests/integration/` | Tests that run against a real OpenCode server. Only test files. |
| `tests/fixtures/` | The support modules shared by the tests. |
| `package.json` | The package manifest. `exports` `.` is `./src/entry.ts`, `imports` maps `#intake/*` to `./src/*/index.ts`, and `files` leaves out `src/**/tests`. |

## Mapping to the architecture

| Architecture element | Path |
| --- | --- |
| `Plugin` | `src/entry.ts`, `src/composition/` |
| `Guard` | `src/guard/` |
| `Run` | `src/run/` |
| `Step`, with the `Proposer` and `Approval` interfaces | `src/step/` |
| `Objective` | `src/objective/` |
| `Understanding` | `src/understanding/` |
| `Approval` | `src/approval/` |
| `TaskStore` | `src/task-store/` |
| `TasksTool` | `src/tasks-tool/` |

## Folders

- Each folder has one cohesive responsibility and is named for what it holds.
- Types, constants and helpers live in the folder of the capability that uses them.
- Each source folder has one barrel, `index.ts`, with only `export * from` or `export { default as Name } from` declarations.
- A folder holds `types.ts` for its types and interfaces, `constants.ts` for its constants, `schemas.ts` for its validation schemas and `predicates.ts` for its `isX` and `hasX` predicates. The other files are named for the function they hold.
- Each folder's unit tests live in its `tests/` folder, which holds only test files.

## Imports

- Inside one folder: `./file`.
- To a child or sibling folder: `./folder` or `../folder`.
- Farther away: the highest folder barrel that does not reexport the consumer, through `#intake/*`.
- Imports and barrels carry no file extension and no `index`.

## References

- [arc42 tip 5-15: align the mapping of source code to building blocks along the directory and file structure](https://docs.arc42.org/tips/5-15/)
- [arc42 tip 5-18: ensure every piece of source code can be located in the building block view](https://docs.arc42.org/tips/5-18/)
- [OpenCode plugins: package layout and exports](https://opencode.ai/docs/build/plugins)
- [OpenCode Effect plugins: main entrypoint](https://opencode.ai/docs/build/plugins/effect)
