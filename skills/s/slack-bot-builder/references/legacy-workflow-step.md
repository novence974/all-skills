# Legacy Workflow Builder Step (Historical)

Historical `WorkflowStep` API: do not deploy this legacy example as a current custom-step implementation; consult Slack's supported workflow APIs. Kept only for reading or migrating old code.

The pattern extended Workflow Builder with custom steps that collect input, run app logic, and output data for later steps — aimed at integrating with Workflow Builder, letting non-technical users use app features, and building reusable automation components.

Structure (`from slack_bolt.workflows.step import WorkflowStep`):

- `edit(ack, step, configure)` — ack, then `configure(blocks=[...])` with input blocks (ticket type `static_select`, title `plain_text_input`, assignee `users_select`).
- `save(ack, view, update)` — ack, read `view["state"]["values"]`, then `update(inputs={...}, outputs=[{"name": "ticket_id", "type": "text", "label": "Created Ticket ID"}, {"name": "ticket_url", ...}])`.
- `execute(step, complete, fail)` — read `step["inputs"][name]["value"]`, run the logic, `complete(outputs={...})` or `fail(error={"message": str(e)})`.
- Register: `app.step(WorkflowStep(callback_id="create_ticket_step", edit=edit, save=save, execute=execute))`.

Anti-patterns: not calling `complete()`/`fail()` in execute, long operations without progress updates, not validating inputs in execute, exposing sensitive data in outputs.
