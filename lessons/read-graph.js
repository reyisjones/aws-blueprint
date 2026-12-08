/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "read-graph",
  "title": "Read a Pipeline Graph",
  "subtitle": "Root jobs have no predecessors. Check that only intended starting work can run immediately. A root deploy often signals a missing dependency.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Follow outgoing arrows",
      "step": 2
    },
    {
      "text": "Approval is a waiting state",
      "step": 4
    },
    {
      "text": "Read the simulator limits",
      "step": 6
    }
  ],
  "legend": [
    {
      "kind": "deploy",
      "label": "job dependencies"
    }
  ],
  "scene": {
    "w": 960,
    "h": 600,
    "groups": [],
    "nodes": [
      {
        "id": "n0",
        "x": 70,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Build",
        "icon": "terminal",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Lint",
        "icon": "check",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Test",
        "icon": "check",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Approval",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Deploy",
        "icon": "terminal",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Verify",
        "icon": "sheet",
        "tone": "orange"
      }
    ],
    "edges": [
      {
        "id": "e0",
        "to": "n1",
        "from": "n0"
      },
      {
        "id": "e1",
        "to": "n2",
        "from": "n0"
      },
      {
        "id": "e2",
        "to": "n3",
        "from": "n1"
      },
      {
        "id": "e3",
        "to": "n3",
        "from": "n2"
      },
      {
        "id": "e4",
        "to": "n4",
        "from": "n3"
      },
      {
        "id": "e5",
        "to": "n5",
        "from": "n4"
      }
    ]
  },
  "steps": [
    {
      "short": "Start at the roots",
      "tag": "problem",
      "title": "Start at the roots",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n0"
      ],
      "flows": [],
      "status": {
        "n0": "run",
        "n1": "wait",
        "n2": "wait",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Root jobs have no predecessors. Check that only intended starting work can run immediately. A root deploy often signals a missing dependency."
      ]
    },
    {
      "short": "Follow outgoing arrows",
      "tag": "concept",
      "title": "Follow outgoing arrows",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n1"
      ],
      "flows": [
        {
          "edge": "e0",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "run",
        "n2": "wait",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Follow a job to the work it unlocks. If two checks depend only on build, neither should wait for the other."
      ]
    },
    {
      "short": "Inspect the join",
      "tag": "concept",
      "title": "Inspect the join",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n2"
      ],
      "flows": [
        {
          "edge": "e1",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "run",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "A deploy that needs lint and test should have both incoming relationships. A missing edge can bypass a required check."
      ]
    },
    {
      "short": "Approval is a waiting state",
      "tag": "concept",
      "title": "Approval is a waiting state",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n3"
      ],
      "flows": [
        {
          "edge": "e2",
          "kind": "deploy"
        },
        {
          "edge": "e3",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "A gate pauses eligible work until a reviewer responds. Rejecting it should stop the dependent release path."
      ]
    },
    {
      "short": "Find the first red job",
      "tag": "concept",
      "title": "Find the first red job",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n4"
      ],
      "flows": [
        {
          "edge": "e4",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "run",
        "n5": "wait"
      },
      "body": [
        "Later gray jobs may be skipped because their prerequisite failed. Start with the failure that caused those skips."
      ]
    },
    {
      "short": "Read the simulator limits",
      "tag": "recap",
      "title": "Read the simulator limits",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n5"
      ],
      "flows": [
        {
          "edge": "e5",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "ok",
        "n5": "ok"
      },
      "body": [
        "The Playground simulates ordering, not real cloud execution. Conditions, dynamic includes, service lifecycle and actual reviewer settings can change a real run.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Find the first failure before investigating downstream skips."
    }
  ]
});
