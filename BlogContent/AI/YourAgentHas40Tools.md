# Your Agent Has 40 Tools. That Is Why It Keeps Picking the Wrong One.

Most teams diagnose wrong-tool selection as a model problem.

It is usually a tool design problem.

And more specifically: a writing problem.

---

There is a bug report that appears in almost every enterprise agent rollout:

"The model keeps calling the wrong tool."

It grabs `getOrderData` when it needed `getOrderStatus`.

It calls a write operation when the user asked a read-only question.

Sometimes it does nothing because multiple tools look equally plausible.

The common reaction is predictable: switch models, increase context window, tweak temperature.

And yet the error pattern barely moves.

The reason is simple and easy to miss:

**A tool definition is not executable logic for the model. It is text the model must interpret at inference time.**

Every tool you expose contributes its name, description, and schema into the model's decision space. On every turn. If that text is ambiguous, the model's behavior will be ambiguous.

Once you accept that, two design rules become non-negotiable:

1. Write tool descriptions for the model as the primary reader.
2. Expose dramatically fewer tools than your backend API contains.

## The Description Is the Interface

<figure>
    <img src="BlogContent/AI/tool-description-interface.png" alt="Tool description as decision interface">
</figure>

Here is how teams often define a tool:

> **Bad:** `getOrderData` - "Returns order data. Params: id (string), inc (bool)."

This might be acceptable API documentation for a human engineer who can inspect source code.

For a model, it is under-specified:

- What does "data" include?
- What does `inc` mean?
- When should this be chosen over similar tools?

When the description is vague, models either avoid the tool or call it speculatively with guessed arguments.

Now compare this:

> **Good:** `lookup_order` - "Look up an order by order ID and return status, line items, ship-to region, and fulfillment state. Use this when a customer asks about the status, contents, or delivery of a specific existing order. Read-only: this tool never modifies an order. It cannot issue refunds, cancel shipments, or change addresses; those are separate permissioned tools."

That rewrite does three high-impact things:

1. It defines exactly what comes back.
2. It states when to use the tool.
3. It states what the tool cannot do.

The third point is the most underrated.

Negative capability language is a practical guardrail. It reduces tool confusion and constrains unsafe assumptions before they happen.

## Your Tool Count Is Probably the Real Failure Driver

Tools are not free.

Each tool schema consumes context budget and selection bandwidth.

If you auto-generate one tool per endpoint from a 60-endpoint legacy API, you do not just pay token cost. You force the model to repeatedly evaluate a crowded, overlapping action space.

That hurts selection quality.

A model choosing among 6 well-scoped tools usually performs well.

A model choosing among 60 near-duplicates with thin descriptions does not.

The pattern is observable in production:

**When tool count mirrors endpoint count, wrong-tool selection tends to rise with tool count.**

## Five Tools, Not Forty: A Better Pattern

<figure>
    <img src="BlogContent/AI/five-tools-pattern.png" alt="Five tools pattern for support agents">
</figure>

Imagine an order system with ~40 operations: lookups, address changes, line-item edits, refunds, cancellations, priority flags, and admin functions.

Your support agent does not need 40 tools.

It likely needs around five:

- lookup order
- check fulfillment
- issue replacement
- propose refund
- add note

That is not oversimplification. It is context engineering discipline.

**1) Expose tasks, not endpoints**

Do not mirror backend shape. Model the agent's actual job.

Every excluded tool is one less chance for misuse, ambiguity, and wasted context.

**2) Enforce role-scoped access**

Tool permissions must reflect operational reality:

- frontline can read and annotate
- senior can replace
- lead approves high-value refunds

The agent should inherit the active operator's entitlement, not the union of all possible privileges.

**3) Separate read and write paths explicitly**

Read calls are safe to retry.

Write calls mutate the world.

Do not hide both inside a single "smart" tool like `manageOrder` with mode flags. You lose clarity for the model, enforceability for policy, and traceability for audit.

If you cannot explain a tool's blast radius in one sentence, split it.

**4) Put consequential writes behind confirmation**

For high-impact actions, the model should propose and a human should confirm.

A refund tool should return a proposal payload (order, amount, reason) and wait for explicit approval before commit.

This is not anti-AI. It is standard defense-in-depth.

Here is what that looks like in a registration layer:

```python
Tool(
    name="lookup_order",
    required_role="csa.read",  # Any authenticated rep may read an order
    is_write=False,  # Read path: never changes system state
    description=(
        "Look up an order by its order ID and return status, line items, "
        "ship-to region, and order value. Use this when a customer asks about "
        "the status or contents of a specific existing order. Read-only: this "
        "tool never modifies an order. It cannot issue refunds, cancel "
        "shipments, or change addresses; those are separate permissioned tools."
    ),
    input_schema={
        "type": "object",
        "properties": {"order_id": {"type": "string"}},
        "required": ["order_id"],
    },
    handler=lambda a: ordercore.get_order(a["order_id"]),
)
```

## The MCP Layer: Scope Servers the Same Way

<figure>
    <img src="BlogContent/AI/mcp-layer-scope-servers.png" alt="MCP layer with domain-scoped servers">
</figure>

With MCP-based architectures, this principle extends one level up.

A single mega-server for orders + payments + shipping + identity looks convenient. In practice, it bloats every connected agent's context and broadens blast radius.

Domain-scoped MCP servers are usually the better trade-off:

- orders server
- payments server
- identity server

That gives you smaller effective context, cleaner ownership, and safer boundaries.

This pattern is visible in public large-scale practice. Pinterest's published MCP approach (April 2026) describes domain-oriented servers, central registry governance, and human-in-the-loop controls for sensitive flows. (As always, validate details against current docs before implementation.)

## Quick Audit Before You Ship

Use this checklist on your current agent:

- Can you justify each tool by a real user task?
- Does each description include when to use it?
- Does each description include what it cannot do?
- Is read vs write explicit in name, policy, and text?
- Do high-impact writes require confirmation?
- If you remove one tool, can you predict what breaks?

If your agent is selecting tools poorly, do not start with a model upgrade.

Start by reducing tool surface and rewriting tool descriptions as decision instructions.

That is often the highest-ROI fix.

---

The tools-as-context framing builds on Anthropic's "Effective Context Engineering for AI Agents" (Sept 2025). The design method in this article is the author's, from the forthcoming book Context Engineering for Enterprise Agents.

Companion code (dependency-free Python MCP server with role scoping and propose-confirm refund flow):

https://github.com/kapoor-labs/context-engineering-enterprise-agents/tree/main/ch07-mcp

## References

1. Anthropic, "Effective Context Engineering for AI Agents" (Sept 2025) - https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
2. Pinterest Engineering, "Building an MCP Ecosystem at Pinterest" (April 2026) - https://medium.com/pinterest-engineering/building-an-mcp-ecosystem-at-pinterest-d881eb4c16f1
3. InfoQ, "Pinterest Deploys Production-Scale Model Context Protocol Ecosystem for AI Agent Workflows" (April 2026) - https://www.infoq.com/news/2026/04/pinterest-mcp-ecosystem/
4. Model Context Protocol specification - https://modelcontextprotocol.io
5. Companion code repository - https://github.com/kapoor-labs/context-engineering-enterprise-agents/tree/main/ch07-mcp
