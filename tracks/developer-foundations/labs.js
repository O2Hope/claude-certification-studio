export const labs = [
  [
    "Handle parallel tool calls",
    "Return every tool_use ID in order. Ignore text blocks.",
    "blocks",
    "{type:string,id?:string}[]",
    'blocks.filter(b => b.type === "tool_use").map(b => b.id)',
    [
      [
        [
          { type: "text" },
          { type: "tool_use", id: "a" },
          { type: "tool_use", id: "b" },
        ],
        ["a", "b"],
      ],
      [[], []],
    ],
  ],
  [
    "Route long tasks",
    'Return "fast" up to 500 tokens and "deep" above 500.',
    "tokens",
    "number",
    'tokens > 500 ? "deep" : "fast"',
    [
      [500, "fast"],
      [700, "deep"],
      [10, "fast"],
    ],
  ],
  [
    "Stop the loop",
    "Return true only when the reason is tool_use and steps is below 5.",
    "turn",
    "{reason:string,steps:number}",
    'turn.reason === "tool_use" && turn.steps < 5',
    [
      [{ reason: "tool_use", steps: 4 }, true],
      [{ reason: "tool_use", steps: 5 }, false],
      [{ reason: "end_turn", steps: 1 }, false],
    ],
  ],
  [
    "Format evidence",
    'Wrap text in <source> tags. Return "No evidence" for an empty string.',
    "text",
    "string",
    'text ? "<source>" + text + "</source>" : "No evidence"',
    [
      ["Paris", "<source>Paris</source>"],
      ["", "No evidence"],
    ],
  ],
  [
    "Link a result",
    "Build a tool_result object with tool_use_id and content from the input id and text.",
    "call",
    "{id:string,text:string}",
    '{type:"tool_result",tool_use_id:call.id,content:call.text}',
    ["a", "b"].map((id) => [
      { id, text: "OK" },
      { type: "tool_result", tool_use_id: id, content: "OK" },
    ]),
  ],
  [
    "Check ownership",
    "Return true only if the signed-in user ID is nonempty and equals the order owner.",
    "order",
    "{user:string,owner:string}",
    "Boolean(order.user) && order.user === order.owner",
    [
      [{ user: "a", owner: "a" }, true],
      [{ user: "", owner: "" }, false],
      [{ user: "a", owner: "b" }, false],
    ],
  ],
  [
    "Filter changed files",
    "Select filenames ending in .ts from a list for a project check.",
    "files",
    "string[]",
    'files.filter(f => f.endsWith(".ts"))',
    [
      [["a.ts", "README.md", "a.ts.bak"], ["a.ts"]],
      [[], []],
    ],
  ],
  [
    "Measure accuracy",
    "Return the fraction of true results. Return 0 for an empty array.",
    "results",
    "boolean[]",
    "results.length ? results.filter(Boolean).length / results.length : 0",
    [
      [[true, false], 0.5],
      [[], 0],
      [[true, true], 1],
    ],
  ],
];

export const hints = [
  "Filter before mapping.",
  "Check the boundary with >.",
  "Combine both checks with &&.",
  "Use a conditional expression.",
  "Use call.id to correlate the result.",
  "Empty IDs can match each other.",
  "Try the endsWith method.",
  "Check length before dividing.",
];
