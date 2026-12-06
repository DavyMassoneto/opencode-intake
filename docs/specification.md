# Intake Specification

## Objective

Intake is an OpenCode plugin that acts before any work starts. For every user message, it determines the objective and improves the prompt, then presents its understanding as the objective and the tasks. The user confirms each of the two steps. Intake ends there: carrying out the tasks is not part of it.

Both steps are performed by Intake's own models, not by the agent that will do the work, so they work even when that agent is a weak model.

## Messages

Every user message goes through both steps, without exception. This includes a message that does not ask for work and one that arrives while tasks are in progress.

Nothing reaches the agent before the user approves the second step.

The user's answers to Intake's questions and approval requests belong to the step in progress.

## First step: objective and prompt

A model receives the message and the conversation history. It does not read files, use tools or open links.

It determines the objective of the message and writes the prompt: the user's request in clear, complete text, without changing what was asked.

When a choice is missing that only the user can make and that changes what they will receive, the model asks, and keeps asking while any remains. It never fills in the choice. A fact it does not know is not a reason to ask: finding it out is the work of the second step.

The user sees the objective and the prompt and chooses:

- approve: the second step begins;
- correct: the model redoes the step with the correction and presents the result again;
- discard: the request ends, nothing reaches the agent and no task is created.

## Second step: understanding and tasks

A second model receives the approved prompt and reads the files needed to understand the context.

It presents its understanding: the objective and the tasks. When an approved task list already exists, the understanding shows what the message changes in it: the tasks that are added, changed or removed. When the message does not change the list, the understanding says so.

The question rule from the first step applies here: if the context reveals a choice that only the user can make, the model asks and does not fill it in.

The user sees the understanding and chooses to approve, correct or discard, with the same effect as in the first step. On approval, the tasks enter the project's task list and Intake ends.
