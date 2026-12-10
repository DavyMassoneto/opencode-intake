# OpenCode Intake

OpenCode plugin that, before any work starts, determines the objective, improves the
prompt and presents the tasks for the user to approve. `docs/specification.md`
is the source of truth; the README summarizes it.

## Keep repo metadata in sync

Any change to scope, behaviour, requirements or license must update, in the same commit:

- `README.md`
- `LICENSE`, if the holder, year or license changes
- the GitHub description and topics:

```sh
gh repo edit DavyMassoneto/opencode-intake --description "..."
gh repo edit DavyMassoneto/opencode-intake --add-topic name --remove-topic name
```

## Rules

- Code, identifiers, contracts, JSON, integration examples, documentation and the `README.md` are written in English.
- Follow SRP, DRY, YAGNI and Clean Code; keep code readable and consistently spaced. Write control-flow bodies on separate lines, with braces.
- Type declarations and constants are separate from implementation; do not declare inline object types in implementation. Constants, texts, magic numbers, identification literals and schemas never sit in implementation code: each lives in its own file. Validation schemas live in `schemas.ts`, which holds only schemas, and never in `constants.ts`.
- Do not mix standalone functions with class declarations in the same file.
- No unnecessary function: a trivial type guard, a trivial predicate, a function that only returns a text or template, a method that only forwards the call.
- Combine type and value imports from the same module into one declaration using inline `type`.
- Do not declare functions inside other functions; keep responsibilities separate.
- Use ternaries only for very small expressions; prefer explicit conditionals when they read better.
- Folders have one cohesive, explicit responsibility. Types, constants and helpers live in the folder of the capability that uses them; do not create shared folders grouped by technical category.
- Imports and barrels never include a file extension or `index`. Inside the same directory use `./file`; for a child or sibling directory use `./component` or `../component`; never `../../`. For farther imports, use the highest directory barrel that does not reexport the consumer. Never import individual files between areas.
- Every code directory contains a barrel named `index.ts`, with only `export * from` or `export { default as Name } from` declarations. Exception: `tests/` directories, which hold only test files.
- A folder's name says what it contains; name it for what it does, not for the domain noun it serves.
- Do not use `any`, `unknown`, `Record`, index signatures, type assertions, casts, `as const` or `satisfies`, or any workaround for them.
- Code comments, default values and unjustified fallbacks, `biome-ignore`, `@ts-ignore`, `@ts-expect-error` and `@ts-nocheck` are forbidden.
- Tests are real: no mocks, fakes, spies, `vi.fn`, `vi.mock` or fake timers. Unit tests exercise real functions; integration tests exercise the plugin on a real OpenCode server. Every verification includes an input that must be rejected, not only inputs that must work.
- Tests use Vitest with `expect`: one scenario per test, fixtures shared in support modules.
- Changing `AGENTS.md`, `biome.json`, `tsconfig.json` or the workflows to make the code fit is the owner's decision.
