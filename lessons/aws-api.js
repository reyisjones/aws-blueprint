/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "aws-api",
  "title": "How the AWS API and CloudFormation Work",
  "subtitle": "The console calls service APIs. The CLI and SDKs also make API requests. AWS has service-specific APIs; there is no single Azure Resource Manager equivalent to rename.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Identify the caller",
      "step": 2
    },
    {
      "text": "Let CloudFormation coordinate",
      "step": 4
    },
    {
      "text": "Use a review point",
      "step": 6
    }
  ],
  "legend": [
    {
      "kind": "request",
      "label": "relationships"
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
        "label": "Console",
        "icon": "portal",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "AWS CLI",
        "icon": "terminal",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Service API",
        "icon": "hub",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "IAM check",
        "icon": "shield",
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
        "label": "Resources",
        "icon": "sheet",
        "tone": "orange"
      }
    ],
    "edges": [
      {
        "id": "e0",
        "to": "n2",
        "from": "n0"
      },
      {
        "id": "e1",
        "to": "n2",
        "from": "n1"
      },
      {
        "id": "e2",
        "to": "n3",
        "from": "n2"
      },
      {
        "id": "e3",
        "to": "n2",
        "from": "n4"
      },
      {
        "id": "e4",
        "to": "n5",
        "from": "n4"
      }
    ]
  },
  "steps": [
    {
      "short": "A click becomes a request",
      "tag": "problem",
      "title": "A click becomes a request",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n0",
        "n1",
        "n2"
      ],
      "flows": [],
      "status": {},
      "body": [
        "The console calls service APIs. The CLI and SDKs also make API requests. AWS has service-specific APIs; there is no single Azure Resource Manager equivalent to rename."
      ]
    },
    {
      "short": "Identify the caller",
      "tag": "concept",
      "title": "Identify the caller",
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
        "Requests use an identity. AWS evaluates the relevant policies. A valid sign-in does not by itself grant permission to create a resource."
      ]
    },
    {
      "short": "Describe a desired stack",
      "tag": "concept",
      "title": "Describe a desired stack",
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
        "A CloudFormation template describes resources and properties. A stack is a managed instance of that template in a target account and region."
      ]
    },
    {
      "short": "Let CloudFormation coordinate",
      "tag": "concept",
      "title": "Let CloudFormation coordinate",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n4",
        "n5"
      ],
      "flows": [],
      "status": {},
      "body": [
        "CloudFormation provisions resources using service APIs. References tell it about dependencies. Independent resources may be created in parallel."
      ]
    },
    {
      "short": "Read events when a stack fails",
      "tag": "code",
      "title": "Read events when a stack fails",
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
        "An accepted request is not a finished deployment. Read stack events for the failed resource and its reason. Rollback can undo work already started."
      ],
      "code": {
        "lang": "bash",
        "title": "Stack events",
        "text": "aws cloudformation describe-stack-events --stack-name blueprint-dev"
      }
    },
    {
      "short": "Use a review point",
      "tag": "recap",
      "title": "Use a review point",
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
        "Create a change set, inspect it, then execute it. Keep template changes in Git. The next lessons connect that review to pipeline approval.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "CloudFormation coordinates service APIs; it does not replace IAM."
    }
  ]
});
