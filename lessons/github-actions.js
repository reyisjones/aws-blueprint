/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "github-actions",
  "title": "GitHub Actions",
  "subtitle": "GitHub discovers workflow YAML under .github/workflows/. Our validation workflow runs for pull requests; AWS deployment is configured separately.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Separate jobs from steps",
      "step": 2
    },
    {
      "text": "Pin reused actions",
      "step": 4
    },
    {
      "text": "Download the reviewed artifact",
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
        "label": "Push",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Workflow",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Runner",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Needs",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Environment",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Artifact",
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
      "short": "Read the workflow location",
      "tag": "problem",
      "title": "Read the workflow location",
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
        "GitHub discovers workflow YAML under .github/workflows/. Our validation workflow runs for pull requests; AWS deployment is configured separately."
      ]
    },
    {
      "short": "Separate jobs from steps",
      "tag": "concept",
      "title": "Separate jobs from steps",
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
        "Steps in a job run on its runner. Jobs can use different machines. Declare needs for ordering and artifacts for files."
      ]
    },
    {
      "short": "Limit workflow permissions",
      "tag": "concept",
      "title": "Limit workflow permissions",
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
        "Start with contents: read. Add id-token: write only to jobs that sign in to AWS. Do not expose deployment access to untrusted pull-request code."
      ]
    },
    {
      "short": "Pin reused actions",
      "tag": "concept",
      "title": "Pin reused actions",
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
        "Reference a full action commit SHA. Record its official release in a comment and in docs/action-pins.json for review."
      ]
    },
    {
      "short": "Configure real approval",
      "tag": "concept",
      "title": "Configure real approval",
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
        "An environment field identifies a target. Required reviewers must be configured in repository settings and supported by the repository plan."
      ]
    },
    {
      "short": "Download the reviewed artifact",
      "tag": "recap",
      "title": "Download the reviewed artifact",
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
        "The deployment job receives the build and review produced earlier in the same run. It verifies hashes and never rebuilds after approval.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Job ordering, artifact transfer and approval are separate controls."
    }
  ]
});
