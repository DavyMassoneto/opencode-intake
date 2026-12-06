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
