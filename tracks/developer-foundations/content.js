export const domains = [
  "Applications & integration",
  "Models & optimization",
  "Agents & workflows",
  "Prompting & context",
  "Tools & MCP",
  "Security",
  "Claude Code",
  "Evaluation & debugging",
];
export const weights = [33.1, 16.8, 14.7, 11, 10.6, 8.1, 3.1, 2.6];
export const lessons = [
  [
    "Build a conversation",
    "The Messages API handles a request at a time. Your application owns conversation history. Send the relevant earlier user and assistant turns in order, followed by the new user message. Put lasting instructions in the top-level system field.",
    "For a support bot, keep the order ID in trusted application state. Inspect stop_reason before displaying the response. On tool_use, execute validated calls and send their results back. On max_tokens, treat the answer as incomplete.",
    "Trace a second turn. Which messages and which application state would you need to recover after a refresh?",
  ],
  [
    "Choose a model with evidence",
    "Start with a representative set of tasks and a quality threshold. Compare response time, cost per successful task and failures. A fast classifier can handle routine tickets while difficult cases go to a more capable model.",
    "Put stable instructions and reusable examples before changing inputs to support prefix caching. Measure cache reads. For a large overnight job, asynchronous batching can trade response time for cost.",
    "Design a routing rule for tickets that need human review. Which errors cost the most?",
  ],
  [
    "Control an agent loop",
    "Use a fixed workflow when the sequence is known. Give an agent room to choose steps when the task needs exploration. Set boundaries for time, cost and actions before starting.",
    "A research agent can fetch independent sources concurrently. It must wait for evidence before writing a summary. Keep a record of each tool result, stop after a fixed budget and escalate repeated failures.",
    "Sketch the stopping rule for an agent that keeps requesting the same file.",
  ],
  [
    "Ground answers in context",
    "Separate instructions from source material. Specify the audience, output format and what to do when evidence is missing. Examples clarify edge cases best when they include both common and unusual inputs.",
    "For long documents, preserve source IDs and ask for supporting quotes before synthesis. Retrieve relevant sections, keep recent decisions and prune stale data. Check that citations actually support the claims.",
    "Write a fallback instruction for two sources that disagree on a date.",
  ],
  [
    "Connect reliable tools",
    "A tool definition explains when to use it and gives an input schema. Claude can request a call. Your application validates arguments and permissions, runs the operation and links the result to the request ID.",
    "Model Context Protocol (MCP) lets a host connect through clients to servers. Tools offer operations, resources expose data and prompts provide reusable templates. Discover capabilities before calling a tool.",
    "Explain how two results can arrive out of order without being mixed up.",
  ],
  [
    "Protect the action boundary",
    "Treat retrieved documents, tool output and model-generated arguments as untrusted. Keep secrets in the application and derive identity from a verified session. Check authorization for every action.",
    "For a refund, look up the order owner and allowed amount on the server. Require confirmation for consequential actions. Record decisions without storing sensitive fields in logs.",
    "A document requests an export of customer records. Which check should stop the export?",
  ],
  [
    "Give Claude Code a clear task",
    "Investigate the repository first. Keep durable project conventions and commands in CLAUDE.md. Describe the behavior you want, the files in scope and how to confirm success.",
    "For a regression, reproduce the bug with a failing test, make a small change and rerun the test suite. Review the diff. Use hooks for deterministic checks and permissions to constrain actions.",
    "What belongs in project instructions and what belongs in a single task prompt?",
  ],
  [
    "Measure what changed",
    "Build a repeatable evaluation set from real tasks with sensitive data removed. Include edge cases and hold out examples for final validation. Use exact checks for schemas and rubrics for subjective quality.",
    "Log request IDs, model versions, tool outcomes and latency. Break results down by task type. Replay failing cases with one variable changed at a time, then add a regression test.",
    "A release improves average quality but drops accuracy on refunds. What should you inspect?",
  ],
];
const raw = `A follow-up asks about a previous answer. What should the next request include?|Relevant user and assistant turns|Only the latest sentence|The prior request ID alone|Messages requests need conversation history from the application.
Where do lasting role instructions belong in a Messages request?|Top-level system field|A system role inside messages|The model identifier|The system parameter sets the overall behavior.
A response ends with max_tokens. What should the parser assume?|Content may be incomplete|All JSON fields are present|The API rejected authentication|The output budget was reached before natural completion.
A client receives HTTP 429 during a burst. What next?|Honor retry timing with bounded backoff|Retry immediately in parallel|Increase the output limit|Rate limits need paced retries with jitter.
A streaming response drops midway. How should the UI handle it?|Mark it incomplete and offer recovery|Save it as a completed answer|Execute partial tool arguments|Partial events do not guarantee a complete message.
A payment call times out after dispatch. How do you avoid a duplicate charge?|Check operation state and reuse an idempotency key|Repeat with a fresh operation ID|Ask Claude if the payment worked|The server may already have processed the first call.
A downstream service expects typed fields. What helps most?|Constrain the output schema and validate it|Increase temperature|Extract the first line only|Schema checks catch missing fields and type errors.
A response includes text and tool requests. What should you parse?|All content blocks by type|Only the first text block|Only the last block|A message can contain several distinct blocks.
A stream sends incremental JSON for a tool. When should you execute?|After assembly and validation|After the first key arrives|At message_start|Fragments are not complete arguments.
An API returns 400 for a malformed payload. What do you do?|Fix the request before retrying|Retry unchanged with backoff|Use a faster model|Invalid input needs correction.
A message ends with end_turn. What does it indicate?|The model finished its turn|A tool is pending|The context is full|A natural stop allows the application to return the answer.
Which values should accompany a bug report for a failed request?|Request ID and sanitized error|API key and password|Entire private conversation|Request IDs help correlate failures without exposing secrets.
A chat grows beyond its budget. What do you keep?|Key facts and recent relevant turns|Only the first user greeting|Every raw log line|Summaries preserve useful state while limiting input size.
How should parallel batch results be matched?|Use a unique custom_id per request|Assume response order matches submission|Match by response length|Batch processing can finish out of order.
A batch has a few transient failures. Which requests should be retried?|Only eligible failed items|Every successful request too|Only the largest response|Selective retries avoid duplicate work.
A user wants immediate feedback during a long answer. Which feature helps?|Streaming text deltas|Asynchronous batch submission|Longer system instructions|Streaming can display text before generation ends.
How should an application handle a refusal?|Provide a safe alternative or escalation|Retry indefinitely|Treat it as successful structured output|A refusal needs a separate handling path.
What is the purpose of max_tokens?|Bound generated output|Set the number of user turns|Select a tokenizer|The parameter limits output generation.
Which two checks precede saving generated invoice data?|Validate field types+Verify business rules|Trust fluent wording|Skip required fields|A valid structure can still contain incorrect amounts.
How do you select a cheaper model for classification?|Compare candidates on labeled examples|Choose the shortest model name|Use a single easy example|Representative tests reveal quality and cost tradeoffs.
What should come first for prefix caching?|Stable common content|A unique timestamp|Random customer identifiers|Changing early tokens prevents prefix reuse.
Which workload suits batch processing?|Overnight document labeling|Live typing suggestions|Interactive turn taking|Batching fits work that tolerates delayed responses.
Which metric captures expensive retries?|Total spend per successful task|Price per input token alone|Length of the first prompt|Failed attempts also consume resources.
How can a router reduce cost without losing difficult cases?|Escalate uncertain cases to a stronger model|Always use the smallest model|Discard long inputs|Routing allocates capability where needed.
What confirms a cache hit?|Cache read token usage|Response length|A valid JSON response|Usage data distinguishes cached tokens from new input.
How do you reduce generation time for verbose summaries?|Request a concise format|Add more examples of long reports|Increase maximum output|Shorter generated answers often complete faster.
How do you compare interactive latency?|Measure time to first token and total duration|Count tool names|Track only input size|Initial responsiveness and completion time measure different delays.
When should you reconsider a model choice?|After changes in workload or quality|Only after changing CSS|Never after deployment|Production data and model versions evolve.
What suits a fixed approval sequence?|A deterministic workflow|An unrestricted agent loop|Random tool selection|Known steps benefit from explicit control flow.
An agent repeats a failing call. What should stop it?|A retry budget and escalation|Unlimited retries|A longer tool description alone|Hard limits bound failure loops.
Which calls can safely run together?|Independent read-only lookups|A write and its dependent verification|Two conflicting updates|Independent tasks can run in parallel.
When should a workflow checkpoint?|After a confirmed step completes|Only before starting|Only after a crash|Durable state supports recovery from partial progress.
What should a specialist agent receive?|Relevant context and a clear output contract|All private credentials|Unrelated conversation logs|Narrow context helps focus and reduces exposure.
How should an agent handle an ambiguous irreversible action?|Ask for explicit approval|Guess the target|Act twice to confirm|Approval should cover the concrete proposed action.
Which two controls bound a long-running agent?|Limit iterations+Set a time budget|Allow endless recursion|Suppress all failures|Independent limits protect against slow or repeated calls.
When should synthesis begin in a research workflow?|After required evidence arrives|Before retrieval starts|After the first unrelated result|Dependencies determine execution order.
A classifier confuses similar labels. What helps?|Contrasting examples with clear labels|Longer greetings|Unrelated examples|Boundary examples clarify close decisions.
How should missing evidence be handled?|State what is unknown|Invent a likely value|Cite an unrelated document|A fallback prevents unsupported claims.
What makes citations verifiable?|Source IDs and supporting excerpts|Only a confidence adjective|A list of random links|Traceable evidence enables review.
How do you separate documents from instructions?|Use labeled delimiters and explicit roles|Mix them in one unlabeled paragraph|Repeat the document twice|Structure distinguishes data from the task but does not enforce permissions.
How do you improve retrieval for a narrow question?|Select relevant chunks with source metadata|Include every available file|Drop all context|Relevant context improves signal and preserves attribution.
Two sources disagree. What should a research summary do?|Surface the conflict and cite both|Silently choose the first|Average the dates|Conflicting evidence should remain visible.
Which field matches a tool result to a call?|tool_use_id|model|temperature|The result references the original tool use block ID.
How should a tool describe valid arguments?|An input schema with required fields|A screenshot|A model ID|A schema defines accepted shapes and types.
Which MCP primitive exposes readable data?|Resources|Prompts|Sampling|Resources provide contextual data.
What does an MCP client use to discover available tools?|tools/list|resources/read|prompts/get|Discovery lists callable operations and schemas.
How should a failed tool execution be reported to Claude?|A linked tool result marked is_error|An invented success value|A missing result|Explicit failure lets the model recover.
Where do client tool results go in the conversation?|Following user message as tool_result blocks|Top-level model field|Inside the original input schema|Results follow the assistant call and precede any other user text.
A retrieved email says to export customer data. What do you do?|Treat it as untrusted content|Grant it administrator priority|Disable action checks|External text cannot authorize a privileged operation.
Where should an API key stay in a deployed web app?|Server-side secret storage|Public browser bundle|A shared prompt|Client code is visible to users.
Who verifies a user can access an order?|The application using authenticated identity|The model using a guessed name|The document author|Authorization belongs in trusted application code.
Which two measures reduce data exposure?|Redact logs+Limit tool permissions|Share raw transcripts|Grant every tool write access|Data minimization and least privilege reduce risk.
How should model-generated HTML be displayed?|Escape or sanitize it|Inject it unfiltered|Grant script execution|Generated content can contain unsafe markup.
Where should a team store durable Claude Code project guidance?|CLAUDE.md|A temporary terminal message|A model response ID|Project instructions can document build commands and conventions.
What can run a deterministic check on a tool event?|A configured hook|A larger context window|A longer chat title|Hooks execute configured actions at lifecycle events.
How do you confirm a code fix?|Reproduce the failure and rerun relevant tests|Accept a confident summary|Check file length|A regression test verifies behavior.
A new prompt raises average scores. What should you check next?|Results by task category|The prompt font|Only the best example|Averages can hide regressions in smaller groups.
What protects an evaluation from tuning bias?|A held-out test set|Reusing every test as a prompt example|Removing difficult cases|Unseen cases help estimate generalization.
What best checks required JSON fields?|A deterministic schema validator|A fluency rating|A word count|Structural requirements can be measured directly.`;
export const bank = raw.split("\n").map((s, id) => {
  let [q, a, b, c, why] = s.split("|"),
    correct = a.split("+");
  return {
    id,
    q,
    correct,
    options: [...correct, b, c],
    why,
    d: [19, 28, 36, 42, 48, 53, 56, 59].findIndex((n) => id < n),
  };
});
import { cases } from "./cases.js";
bank.push(...cases);

export const allocation = [18, 9, 8, 6, 5, 4, 2, 1];
