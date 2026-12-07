/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "yaml-bugs",
  "title": "Common YAML Bugs",
  "subtitle": "If the file cannot be parsed, there is no meaningful job graph. Start at the parser line and also inspect the lines immediately above it.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Tabs are not indentation",
      "step": 2
    },
    {
      "text": "Declare GitLab stages",
      "step": 4
    },
    {
      "text": "Change one thing and recheck",
      "step": 6
    }
  ],
  "legend": [
    {
      "kind": "request",
      "label": "reading sequence"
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
        "label": "Indentation",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Job ID",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Needs",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Stage",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Cycle",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Line number",
        "icon": "sheet",
        "tone": "orange"
      }
    ],
    "edges": [
      {
        "id": "e0",
        "to": "n1",
        "from": "n0",
        "label": "next concept",
        "dashed": true
      },
      {
        "id": "e1",
        "to": "n2",
        "from": "n1",
        "label": "next concept",
        "dashed": true
      },
      {
        "id": "e2",
        "to": "n3",
        "from": "n2",
        "label": "next concept",
        "dashed": true
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n3",
        "label": "next concept",
        "dashed": true
      },
      {
        "id": "e4",
        "to": "n5",
        "from": "n4",
        "label": "next concept",
        "dashed": true
      }
    ]
  },
  "steps": [
    {
      "short": "Syntax errors come first",
      "tag": "problem",
      "title": "Syntax errors come first",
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
      "status": {},
      "body": [
        "If the file cannot be parsed, there is no meaningful job graph. Start at the parser line and also inspect the lines immediately above it."
      ]
    },
    {
      "short": "Tabs are not indentation",
      "tag": "concept",
      "title": "Tabs are not indentation",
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
      "flows": [],
      "status": {},
      "body": [
        "Use spaces for YAML indentation. The Playground inserts two spaces when you press Tab in the editor."
      ]
    },
    {
      "short": "Use IDs, not display names",
      "tag": "concept",
      "title": "Use IDs, not display names",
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
      "flows": [],
      "status": {},
      "body": [
        "GitHub needs references the mapping key under jobs. A friendly name can contain spaces and still not be a valid dependency ID."
      ]
    },
    {
      "short": "Declare GitLab stages",
      "tag": "concept",
      "title": "Declare GitLab stages",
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
      "flows": [],
      "status": {},
      "body": [
        "A job cannot use an undeclared custom stage. Add the stage in the intended order, then check the resulting dependency edges."
      ]
    },
    {
      "short": "Check numeric runOrder",
      "tag": "concept",
      "title": "Check numeric runOrder",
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
      "flows": [],
      "status": {},
      "body": [
        "CodePipeline runOrder is a positive integer. Equal values mean parallel actions, so approval and execution must not share the same group."
      ]
    },
    {
      "short": "Change one thing and recheck",
      "tag": "recap",
      "title": "Change one thing and recheck",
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
      "flows": [],
      "status": {},
      "body": [
        "Use Problems to jump to a line. Fix one issue, let the graph redraw, and verify the required path still exists.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Use the line number and graph together to test your correction."
    }
  ]
});
