/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "debug-logs",
  "title": "Read the Logs",
  "subtitle": "Before changing code, record the commit, account, region and failing job. Logs from a different run can tell a convincing but irrelevant story.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Read the first failed command",
      "step": 2
    },
    {
      "text": "CodeBuild logs explain commands",
      "step": 4
    },
    {
      "text": "Keep debug output controlled",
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
        "label": "Failure",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Job log",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Stack events",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CodeBuild log",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CloudTrail",
        "icon": "logs",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Fix",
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
      "short": "Record the target and time",
      "tag": "problem",
      "title": "Record the target and time",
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
        "Before changing code, record the commit, account, region and failing job. Logs from a different run can tell a convincing but irrelevant story."
      ]
    },
    {
      "short": "Read the first failed command",
      "tag": "concept",
      "title": "Read the first failed command",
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
        "Find the first red job, then its first failed step. Read the surrounding context rather than only the final generic exit message."
      ]
    },
    {
      "short": "CloudFormation events identify resources",
      "tag": "code",
      "title": "CloudFormation events identify resources",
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
        "Stack events contain logical IDs, statuses and status reasons. Read CREATE_FAILED or UPDATE_FAILED reasons before assuming the template syntax is wrong."
      ],
      "code": {
        "lang": "bash",
        "title": "Inspect stack events",
        "text": "aws cloudformation describe-stack-events --stack-name blueprint-dev"
      }
    },
    {
      "short": "CodeBuild logs explain commands",
      "tag": "concept",
      "title": "CodeBuild logs explain commands",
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
        "Open the failed phase in CodeBuild and inspect its CloudWatch log stream. A command error and an artifact upload error occur at different stages."
      ]
    },
    {
      "short": "Use CloudTrail for API identity",
      "tag": "concept",
      "title": "Use CloudTrail for API identity",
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
        "For an unexpected API action, correlate event time, role and request. CloudTrail complements command logs; it does not replace application diagnostics."
      ]
    },
    {
      "short": "Keep debug output controlled",
      "tag": "recap",
      "title": "Keep debug output controlled",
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
        "Verbose logs can reveal sensitive context. Share a redacted excerpt, fix the first cause and remove temporary tracing after diagnosis.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Correlate the same commit, account, region and time across logs."
    }
  ]
});
