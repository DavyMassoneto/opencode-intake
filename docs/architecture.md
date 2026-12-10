# Intake Architecture

## Identification

System of interest: OpenCode Intake, an OpenCode server plugin written with the Effect API of `@opencode/plugin`. Its behaviour is defined in [the specification](specification.md).

## Stakeholders and concerns

| Concern | Stakeholder | Source |
| --- | --- | --- |
| C1. Every user message becomes an approved objective and an approved set of tasks. | User | Specification: Objective, Messages |
| C2. Nothing reaches the agent before the user approves the second step. | User | Specification: Messages |
| C3. Both steps are performed by Intake's own models. | User | Specification: Objective |
| C4. Approved tasks enter the project's task list. | User | Specification: Second step |

## Viewpoints

| Viewpoint | Frames | Stakeholders | Model kinds | References |
| --- | --- | --- | --- | --- |
| Context | C2, C3 | User | Context diagram, table of external elements | [arc42 §3](https://docs.arc42.org/section-3/), [C4 system context](https://c4model.com/diagrams/system-context) |
| Structure | C1, C2, C4 | User | Component diagram, component table | [arc42 §5](https://docs.arc42.org/section-5/), [C4 component](https://c4model.com/diagrams/component) |

## Context view

```mermaid
flowchart LR
    user(["User"]) -- "message, answers, decisions" --> opencode["OpenCode"]
    opencode -- "questions, proposals" --> user
    opencode -- "prompt hook" --> intake["Intake"]
    intake -- "forms, approved prompt" --> opencode
    intake -- "model calls" --> models["Intake's models"]
    opencode -- "approved message" --> agent["Agent"]
```

| External element | Relationship with Intake | OpenCode surface |
| --- | --- | --- |
| User | Sends the messages. Answers the questions and approves, corrects or discards each step. | `session.form.*` |
| OpenCode | Hosts Intake and runs its hook on each user message. | `Plugin.define`, `ctx.options`, `session.hook("prompt")` |
| Intake's models | Perform step one and step two. | `experimental.generate.text`, `session.create`, `prompt`, `wait` |
| Agent | Receives the message once the second step is approved. | The edit made by the `prompt` hook |

Surface documented in [server plugins](https://opencode.ai/docs/build/plugins/server) and [Effect plugins](https://opencode.ai/docs/build/plugins/effect).

## Structure view

```mermaid
flowchart TD
    Plugin --> Guard
    Plugin --> TasksTool
    Guard --> Run
    Run --> Step
    Run --> TaskStore
    Step --> Proposer
    Step --> Approval
    Objective -.->|implements| Proposer
    Understanding -.->|implements| Proposer
    TasksTool --> TaskStore
```

| Component | Responsibility | OpenCode surface |
| --- | --- | --- |
| `Plugin` | Reads the options, builds the other components, registers the hook and the tool. | `Plugin.define`, `ctx.options` |
| `Guard` | Passes internal sessions through untouched. | `session.hook("prompt")` |
| `Run` | One message end to end: step one, step two, commit or discard. | |
| `Step` | The loop of both steps: questions, correction, discard. | |
| `Objective` | Proposer of step one. A stateless model call with Intake's own model. | `experimental.generate.text`, `session.context` |
| `Understanding` | Proposer of step two. Owns its worker session, created per run and removed at its end, with Intake's own model and the reading, listing and searching tools, restricted by a `context` hook. | `session.create`, `prompt`, `wait`, `context`, `remove` |
| `Approval` | Turns questions and proposals into session forms on the user's session, bound to the step in progress, and answers into decisions. | `session.form.*` |
| `TaskStore` | Owns the project's task list and applies approved changes. | `ctx.storage` |
| `TasksTool` | Gives the agent read access to the task list. | `tool.transform` |

Interfaces:

- `Proposer`: step context in, questions or a proposal out.
- `Approval`: questions or a proposal in, answers or a decision out.

Data: the task list is owned by `TaskStore`, kept in plugin storage, one list per project. The approval of step two applies its changes to it. The agent reads it through `TasksTool`.

## References

- [ISO/IEC/IEEE 42010: Architecture descriptions](http://www.iso-architecture.org/ieee-1471/ads/)
- [ISO/IEC/IEEE 42010: Defining architecture](http://www.iso-architecture.org/ieee-1471/defining-architecture.html)
