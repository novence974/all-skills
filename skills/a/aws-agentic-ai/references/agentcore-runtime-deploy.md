# Agentcore Runtime Deploy

Bundled reference for the **aws-agentic-ai** skill. `SKILL.md` in the skill root is the source of truth; this file completes the reference it points to.

## Skill purpose

AWS Bedrock AgentCore comprehensive expert for deploying and managing AI agents at scale. Use when working with any AgentCore service including Gateway, Runtime, Memory, Identity, Code Interpreter, Browser, Observability, Agent Registry, or Evaluations.

## Where this file is used

- - **Runtime Deployment & Operations**: `references/agentcore-runtime-deploy.md` - CDK deployment (L1/L2 constructs), multi-Runtime architecture, security model, observability (OTel/CloudWatch), BedrockAgentCoreApp vs FastAPI comparison

## Guidance

Apply the aws-agentic-ai workflow from `SKILL.md` to the **agentcore runtime deploy** topic: confirm the goal and inputs first, follow the skill's steps in order, and verify the result against the skill's own checks before reporting completion. Do not invent tool output, file contents, or external facts; read the real inputs and state plainly what could not be verified.

## Related sections in SKILL.md

- When to Use
- AWS Documentation Requirement
- Available Services
- Common Workflows
- Deep-Dive References
- Cross-Service Resources
- Additional Resources
- Example

## Verification

- The referenced path exists inside the installed skill folder.
- The work follows `SKILL.md`; this file adds no conflicting instruction.
- Any placeholder, missing input, or unverified claim is reported explicitly.
