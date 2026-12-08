/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "sam",
  "title": "Serverless with AWS SAM",
  "subtitle": "A function needs code, permissions and event configuration. SAM provides concise definitions for these serverless patterns.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "SAM extends CloudFormation",
      "step": 2
    },
    {
      "text": "Test locally with limits",
      "step": 4
    },
    {
      "text": "Observe events and clean up",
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
        "label": "Event",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Function",
        "icon": "lambda",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "SAM template",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Build",
        "icon": "terminal",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CloudFormation",
        "icon": "cloudformation",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Logs",
        "icon": "logs",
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
      "short": "Serverless still has infrastructure",
      "tag": "problem",
      "title": "Serverless still has infrastructure",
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
        "A function needs code, permissions and event configuration. SAM provides concise definitions for these serverless patterns."
      ]
    },
    {
      "short": "SAM extends CloudFormation",
      "tag": "concept",
      "title": "SAM extends CloudFormation",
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
        "A SAM template uses a transform and serverless resource types. Deployment expands those definitions into CloudFormation resources."
      ]
    },
    {
      "short": "Build the application artifacts",
      "tag": "concept",
      "title": "Build the application artifacts",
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
        "sam build prepares application artifacts. Build dependencies may differ by language and runtime; verify the project requirements."
      ]
    },
    {
      "short": "Test locally with limits",
      "tag": "concept",
      "title": "Test locally with limits",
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
        "SAM CLI supports local invocation and API testing. Local tests do not reproduce every IAM, event delivery or service behavior."
      ]
    },
    {
      "short": "Review the stack deployment",
      "tag": "concept",
      "title": "Review the stack deployment",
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
        "The deployment still uses AWS permissions and CloudFormation lifecycle. Inspect generated resources, parameters and change sets before execution."
      ]
    },
    {
      "short": "Observe events and clean up",
      "tag": "recap",
      "title": "Observe events and clean up",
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
        "Use function logs and metrics to understand failures. Review resource retention and remove the learning stack when finished; serverless does not mean zero cost.",
        "Read the <a href=\"https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Serverless removes server management, not permissions or operations."
    }
  ]
});
