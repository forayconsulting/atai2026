# AI-Augmented Knowledge Work: A Practitioner's Framework

## The Problem with AI Wrappers

Every week there's a new AI startup that promises to automate some slice of knowledge work. Timesheet-to-invoice tools. Proposal generators. Forecasting engines. Each one is essentially the same thing: someone figured out what context an LLM needs to do a task, packaged it up, and is charging you a subscription.

But general-purpose AI tools like Claude Desktop and Claude Code are eating these wrappers for lunch. The underlying capability is the same. The difference is that the wrapper did the context engineering for you - and that's also its ceiling. They've encoded *one* process for *one* type of task.

When you understand the underlying principle, you can apply it flexibly, to your actual work, in your actual context.

## The Shift: Process Over Outcomes

The instinct is to treat AI like a vending machine. Describe what you want, hope the machine dispenses something decent. This works sometimes. It fails unpredictably.

The better frame: instead of prompting for outcomes, prompt for *cognitive processes*. Think about how you would actually do the work - the steps, the questions you'd ask yourself, the checkpoints - and externalize that process as context for the model.

This requires metacognition. Most people have never had to articulate their own cognitive process for doing knowledge work. You just... do it. But if you can surface it, you can hand it off.

## The Trap: Externalizing Imaginary Cognition

Here's where people get into trouble: "Think through this like a senior tax attorney would."

If you don't actually know how a senior tax attorney thinks, you have no way to evaluate whether the model is doing it correctly or producing confident-sounding garbage. You've lost the feedback loop. You can't intervene when something goes sideways because you don't know what the process *should* look like.

So the rule tightens: externalize *your own* cognitive process, or at least one you understand well enough to supervise. The AI becomes a force multiplier on existing competence, not a substitute for competence you don't have.

## Production Mode vs Learning Mode

This creates two distinct modes of working:

**Production mode**: You know the process well enough to audit the output. You externalize your cognitive process, you intervene mid-stream when needed, you ship the result. The AI gives you speed without sacrificing quality because your judgment stays in the loop.

**Learning mode**: You don't know the process well enough to audit the output. You use the AI to build understanding - ask it to explain its choices, compare against other sources, build your mental model. You don't ship the output. You're developing the judgment that will let you supervise future work.

The discipline is not confusing the two. Problems arise when people think they're in production mode but they're actually in "I don't know enough to know what I don't know" mode. They ship the output without realizing they couldn't actually audit it.

Graduate to production mode only when you can reliably spot errors.

## Choosing Your Client: Claude Desktop vs Claude Code

Not all tasks are best suited to the same interface. Picking the right client matters.

**Claude Desktop** (chat interface) is best for:

- Document-heavy work where you're uploading files and iterating on them
- Tasks where you want tight control over each step
- Work that benefits from MCP integrations (Google Drive, Slack, etc.)
- Learning mode work where you want conversational back-and-forth
- Non-technical users or tasks that don't require code execution

**Claude Code** (terminal/CLI) is best for:

- Agentic workflows where you want Claude to execute, test, and iterate autonomously
- Tasks that touch the filesystem - reading, writing, transforming multiple files
- Work that benefits from direct tool execution (build systems, test suites, scripts)
- Automation and pipelines where you want hands-off operation
- Technical users comfortable with terminal workflows

**Hybrid approach**: Some tasks benefit from starting in Claude Desktop (comprehension, planning) and moving to Claude Code (execution, iteration). The cognitive phase often determines the best client.

## The Process

**1. Identify the task and the imaginary wrapper**

What AI wrapper would exist for this exact task? This clarifies what you're trying to automate and what the inputs/outputs actually are.

**2. Surface your cognitive process**

How would you actually do this work, step by step? Not the ideal process, not what a more senior person would do - your actual process that you can supervise.

**3. Break the work into cognitive phases**

Most knowledge work moves through distinct phases with different characters:

- **Comprehension**: reading, ingesting, understanding, building an ontology of the inputs
- **Generation**: producing new material based on that understanding - drafts, lists, breakdowns
- **Analysis**: identifying patterns, dependencies, priorities, risks, critical paths
- **Communication**: contextualizing the work product to tell a story for an audience

Not every task has all four. But recognizing the phase you're in clarifies what kind of thinking is required and what "good" looks like.

**4. Assess your audit capability per phase**

Be honest: which phases can you supervise? Which can't you? This determines whether you're in production mode or learning mode for each phase.

**5. Select the right client for each phase**

Match the tool to the work. Comprehension phases often benefit from Claude Desktop's conversational interface. Execution-heavy phases often benefit from Claude Code's agentic capabilities.

**6. Map your data integration paths**

The cognitive process doesn't matter if you can't get the data into context. For each source:

- Where does the data actually live? (SaaS tools, spreadsheets, documents, email, your head)
- What's the integration path? (copy/paste, file upload, API/MCP, manual transcription)
- Match friction to frequency - high friction is acceptable for one-off work, not daily workflows
- Recognize that uploads and paste create stale snapshots; live integrations keep context fresh but cost setup time
- Some critical context lives only in your head - this must be articulated, not extracted from a system

**7. Treat phase handoffs as checkpoints**

Review the output of each phase before it becomes input for the next. Errors in early phases cascade downstream. The checkpoint is where your judgment earns its keep.

**8. Recurse when necessary**

Any phase that feels too complex to audit cleanly might need its own comprehension â†’ generation â†’ analysis â†’ communication breakdown.

Signs you might need to recurse:

- The output is too large to review coherently
- The phase requires multiple distinct skill sets
- You're uncertain where an error came from

Signs you should not recurse:

- You're procrastinating
- The task is already well-understood
- The overhead exceeds the value

The goal is minimum viable decomposition: break it down only as much as needed to keep your judgment in the loop.

---

## Prompting Best Practices

Before diving into the examples, here are the key principles that make prompts effective:

- **Be explicit and specific**: Claude responds well to precise instructions. Instead of "be concise," say "limit your response to 2-3 sentences."
- **Use XML tags for structure**: Claude was trained with XML tags. Use them to separate context, instructions, and examples.
- **Provide examples**: Show, don't just tell. One or two examples clarify requirements better than paragraphs of description.
- **Explain the why**: Providing motivation behind instructions helps Claude make better judgment calls.
- **Break complex tasks into steps**: Focused tasks with clear boundaries produce higher quality than trying to accomplish multiple objectives at once.
- **Match tone to desired output**: Claude tends to mirror the style of the prompt.

---

## Example: Project Management (Timesheets, Invoicing, Burndown)

**The imaginary wrapper**: Automated timesheet-to-invoice pipeline with burndown visualization and alerts.

**Best client**: Claude Desktop for comprehension and analysis (document uploads, conversational iteration). Claude Code if you need to automate recurring exports or build scripts that process CSV files.

### Cognitive Phases with Example Prompts

**Comprehension Phase**: Ingest timesheets, categorize by project/task/person, reconcile against SOW line items

```
<context>
I'm a project manager reconciling this week's timesheets against our SOW. 
The SOW has 5 budget line items. The timesheets come from Harvest as a CSV export.
</context>

<documents>
[Paste or upload: SOW excerpt with budget lines, Harvest CSV export]
</documents>

<task>
Review the attached timesheet export and SOW budget lines. For each timesheet entry:
1. Map it to the appropriate SOW line item
2. Flag any entries that don't clearly map to a budget line
3. Note the current hours burned vs. budgeted for each line item
</task>

<output_format>
A table showing: SOW Line Item | Budgeted Hours | Hours This Week | Total Burned | Remaining
Followed by a list of any flagged entries that need my review.
</output_format>
```

**Generation Phase**: Produce draft invoices, calculate burndown metrics, flag variances

```
<context>
Based on the reconciliation we just completed, I need to generate the client invoice 
for this billing period. Our standard terms are Net 30, and we bill monthly in arrears.
</context>

<prior_output>
[Reference the reconciliation table from the previous phase]
</prior_output>

<task>
Generate a draft invoice that:
1. Groups billable hours by SOW line item
2. Applies our standard rate of $175/hour
3. Includes a brief description of work performed per line item (based on the task descriptions in the timesheet)
4. Calculates the total due
</task>

<constraints>
Keep line item descriptions to one sentence each. 
Flag any line items where we've exceeded 80% of budget - I'll need to discuss these with the client.
</constraints>
```

**Analysis Phase**: Identify at-risk tasks, spot scope creep, surface resource issues

```
<context>
I'm preparing for our weekly internal project review. I need to identify any risks 
or issues before the client status meeting tomorrow.
</context>

<data>
[Reference: reconciliation table, burndown trend from past 4 weeks]
</data>

<task>
Analyze the project health and surface:
1. Any SOW line items that are burning faster than planned (pace to exceed budget)
2. Tasks where hours are being logged but weren't in the original SOW (potential scope creep)
3. Team members who are over/under-allocated relative to the plan

For each issue, suggest a specific conversation I should have (with whom, about what).
</task>

<output_format>
Organize by risk severity: Red (needs immediate action), Yellow (monitor closely), Green (on track).
</output_format>
```

**Communication Phase**: Generate status reports and client summaries

```
<context>
I need to send the weekly status update to the client. They prefer brief, 
professional updates - not overly detailed. They care most about: are we on track, 
and are there any decisions they need to make?
</context>

<raw_material>
[Reference: analysis output from previous phase]
</raw_material>

<task>
Draft a client status email that:
1. Opens with a one-sentence overall status (green/yellow/red)
2. Summarizes progress this week in 2-3 sentences
3. Highlights any items that need client input or decision
4. Provides the updated budget burn summary
</task>

<tone>
Professional but warm. We have a good relationship with this client. 
Avoid jargon. Be direct about issues without being alarming.
</tone>
```

**What you can audit**: Categorization logic, invoice accuracy, whether the flags match your gut from being close to the project.

**What you probably can't audit without learning**: Statistical burndown projections if you don't understand the math behind them.

**Data integration**:

- Timesheets live in a SaaS tool (Harvest, Toggl, Monday) - export CSV or connect via API/MCP if available
- SOW and budget docs are static - upload once, reference repeatedly
- The reconciliation logic and "what's actually going on" context lives in your head - this must be articulated, not extracted

---

## Example: Budget Forecasting

**The imaginary wrapper**: Actuals-to-forecast tool with scenario modeling and executive summaries.

**Best client**: Claude Desktop for most phases (document-heavy, analytical). Claude Code if you're building a repeatable forecasting pipeline that processes exports from your accounting system.

### Cognitive Phases with Example Prompts

**Comprehension Phase**: Ingest historical actuals, normalize categories, identify patterns

```
<context>
I'm building next year's budget forecast. I have 24 months of historical P&L data 
exported from QuickBooks. Our fiscal year is calendar year. I'm the finance lead 
and I've been with the company for 3 years, so I have context on what drove the numbers.
</context>

<documents>
[Upload: P&L export as CSV or Excel]
</documents>

<task>
Review the historical data and help me build an understanding of our patterns:
1. Identify any obvious seasonality by expense category
2. Flag any months that look anomalous (spikes or dips that break the pattern)
3. Calculate the average monthly spend and growth rate for each major category
</task>

<my_context>
A few things I know that might explain anomalies:
- We did a big marketing push in March 2024
- We hired 3 engineers in Q3 2023
- The spike in professional services in Nov 2023 was a one-time legal matter
</my_context>

<output_format>
A summary table by category with: Avg Monthly | Trend Direction | Seasonality Notes | Anomalies Flagged
</output_format>
```

**Generation Phase**: Produce baseline forecast with scenario variants

```
<context>
Now I need to generate the actual forecast. I want three scenarios: 
baseline (continue current trajectory), growth (we land the two big deals in pipeline), 
and conservative (we lose one major client).
</context>

<assumptions>
Baseline: 10% revenue growth, headcount flat, 5% inflation on vendors
Growth: 25% revenue growth, add 2 headcount in Q2, proportional increase in variable costs
Conservative: -5% revenue, reduce contractor spend by 20%, freeze hiring
</assumptions>

<prior_analysis>
[Reference: the pattern analysis from comprehension phase]
</prior_analysis>

<task>
Generate a month-by-month forecast for all three scenarios. 
For each scenario, show: Revenue, COGS, Gross Margin, Operating Expenses (by category), 
Net Income.
</task>

<output_format>
Three separate tables, one per scenario. 
Highlight the months where the scenarios diverge most significantly.
</output_format>
```

**Analysis Phase**: Sensitivity analysis, identify key drivers

```
<context>
Before I present this to leadership, I need to understand what really matters - 
which assumptions have the biggest impact on our outcomes.
</context>

<scenarios>
[Reference: the three scenario forecasts]
</scenarios>

<task>
Help me understand the sensitivity of the forecast:
1. Which 3 assumptions have the biggest impact on net income?
2. What's the break-even point on revenue - how much can we decline before we're cash-flow negative?
3. Where do we have the most uncertainty (i.e., assumptions I should validate with the team)?
</task>

<output_format>
Rank the drivers by impact, with a plain-English explanation of each. 
I need to be able to explain this to a non-finance executive.
</output_format>
```

**Communication Phase**: Executive summary and narrative

```
<context>
I'm presenting to the CEO and board next week. They have 15 minutes for the budget section.
They'll want to understand: what's the plan, what are the risks, what decisions do they need to make.
</context>

<raw_material>
[Reference: scenarios and sensitivity analysis]
</raw_material>

<task>
Draft the narrative section of my budget presentation:
1. One paragraph executive summary (what's the headline?)
2. Three key assumptions they should know about
3. Two decisions I need from them (e.g., approve headcount, set growth targets)
4. The single biggest risk and how we'd mitigate it
</task>

<tone>
Confident but not overconfident. Acknowledge uncertainty where it exists. 
These are experienced executives - don't oversimplify, but be crisp.
</tone>
```

**What you can audit**: Whether the historical read is accurate, whether assumptions match business reality, whether the narrative actually explains what's happening.

**What you probably can't audit without learning**: Statistical modeling choices, confidence intervals, whether the sensitivity analysis methodology is sound.

**Data integration**:

- Actuals live in accounting software or ERP - export CSV or API if accessible
- Historical context and business narrative lives in your head or scattered across emails and docs - manual articulation required
- The model needs both the numbers *and* your interpretation of what drove them

---

## Example: Presales Scoping and Estimation

**The imaginary wrapper**: RFP-to-proposal generator with estimation engine and similar-project lookup.

**Best client**: Start in Claude Desktop for comprehension (uploading RFP docs, conversational clarification of requirements). Move to Claude Code if you have historical project data in files that need to be parsed and compared, or if you're generating the final proposal document programmatically.

### Cognitive Phases with Example Prompts

**Comprehension Phase**: Parse requirements, map to capabilities, identify gaps

```
<context>
We just received an RFP for a data platform modernization project. 
I'm the solutions architect leading the response. I need to understand 
what they're actually asking for before I can estimate.
</context>

<documents>
[Upload: RFP document, any supplementary materials from the client]
</documents>

<our_capabilities>
We offer: data strategy consulting, cloud migration (AWS/Azure/GCP), 
data pipeline development (Spark, Airflow, dbt), analytics/BI implementation, 
ML model development, and managed services.
</our_capabilities>

<task>
Parse this RFP and extract:
1. Explicit requirements (what they specifically asked for)
2. Implicit requirements (what they'll need but didn't state)
3. Ambiguities (requirements that are unclear or could be interpreted multiple ways)
4. Gaps (things they're asking for that we don't do, or would need to partner for)
</task>

<output_format>
Organize by workstream/phase if the RFP suggests a structure. 
For each ambiguity, suggest a clarifying question I should ask.
</output_format>
```

**Generation Phase**: Build work breakdown structure and estimates

```
<context>
Based on our requirements analysis, I need to build out the WBS and initial estimates. 
We typically estimate in person-weeks and use t-shirt sizing (S/M/L/XL) for early-stage scoping.
</context>

<requirements>
[Reference: parsed requirements from comprehension phase]
</requirements>

<estimation_context>
Our typical team composition for this type of work: 1 solutions architect (me), 
1-2 senior engineers, 1-2 mid-level engineers, 1 data analyst. 
We assume 36 billable hours per person per week.
</estimation_context>

<task>
Generate a work breakdown structure with estimates:
1. Break down into phases and tasks
2. For each task: brief description, t-shirt size, estimated person-weeks, key assumptions
3. Identify dependencies between tasks
4. Flag any tasks with high estimation uncertainty
</task>

<output_format>
Hierarchical WBS format. Include a summary roll-up of total person-weeks by phase.
</output_format>
```

**Analysis Phase**: Risk assessment and historical comparison

```
<context>
Before I finalize estimates, I need to gut-check against our past experience 
and identify the risks that could blow up the project.
</context>

<current_estimate>
[Reference: WBS from generation phase]
</current_estimate>

<historical_reference>
Our last 3 similar projects:
- Acme Corp data platform: estimated 24 weeks, actual 32 weeks (client data quality issues)
- Beta Inc cloud migration: estimated 16 weeks, actual 18 weeks (scope creep on reporting)
- Gamma LLC analytics build: estimated 12 weeks, actual 11 weeks (clean handoff)
</historical_reference>

<task>
Analyze the estimate:
1. How does this compare to our historical projects in size and complexity?
2. What are the top 5 risks that could cause overrun?
3. For each risk, suggest a mitigation or a way to bound our exposure in the SOW
4. Recommend whether I should add contingency, and how much
</task>

<output_format>
Risk register format with: Risk | Likelihood | Impact | Mitigation | SOW Language Suggestion
</output_format>
```

**Communication Phase**: Proposal narrative and pricing

```
<context>
Now I need to write the actual proposal. Our standard format is: 
Executive Summary, Understanding of Requirements, Approach, Team, Timeline, Pricing, 
Terms and Assumptions.
</context>

<raw_material>
[Reference: requirements analysis, WBS, risk assessment]
</raw_material>

<client_context>
This is a mid-market financial services company. They're risk-averse and 
compliance-conscious. They mentioned in the RFP that they've had bad experiences 
with vendors who overpromised. They value transparency and predictability.
</client_context>

<task>
Draft the Executive Summary and Approach sections:
1. Executive Summary: 2-3 paragraphs that show we understand their problem and have a clear path to solving it
2. Approach: describe our methodology, how we'll work with their team, and how we'll manage risk

Don't oversell. Acknowledge complexity where it exists. 
Emphasize our process for avoiding the overruns they've experienced before.
</task>

<tone>
Confident, consultative, transparent. 
We're the trusted advisor, not the aggressive salesperson.
</tone>
```

**What you can audit**: Whether the WBS is complete, whether estimates pass the smell test against your experience, whether the scope narrative actually addresses what the client asked for.

**What you probably can't audit without learning**: Estimation for service lines you haven't personally delivered, technical complexity in domains outside your expertise.

**Data integration**:

- Client requirements come as documents (RFPs, emails, meeting notes) - upload or paste
- Your service catalog and historical estimates may not be documented anywhere - you may need to create this artifact once, then reuse it
- Pricing and margin rules might be in a spreadsheet or just in your head - formalize once, feed as context

**Recursion example**: For a complex or ambiguous RFP, the comprehension phase might need its own breakdown:

- *Comprehension*: Parse the RFP, extract explicit requirements
- *Generation*: Infer implicit requirements, surface unstated assumptions
- *Analysis*: Map requirements to your capabilities, identify gaps
- *Communication*: Produce a requirements summary for internal review before moving to estimation

You recurse here because an error in requirements understanding cascades through everything downstream. The checkpoint matters.

---

## The Bottom Line

The goal is speed without sacrificing quality. You get there by keeping your judgment in the loop - not at the end, evaluating a final deliverable, but throughout, at every phase transition.

AI wrappers sell convenience. The framework here requires more from you: metacognition about your own process, honesty about what you can and can't audit, discipline about production versus learning mode. But it scales to any task, adapts to your context, and compounds as you develop expertise.

The leverage is real. But it's leverage on what you already know how to do.