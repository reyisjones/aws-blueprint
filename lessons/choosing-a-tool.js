/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "choosing-a-tool",
  "title": "Choosing a Tool",
  "subtitle": "Ask who owns deployments, how changes are reviewed and where state lives. Choose a tool the team can operate and debug.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "CloudFormation or CDK",
      "step": 2
    },
    {
      "text": "HCL or general-purpose code",
      "step": 4
    },
    {
      "text": "Avoid deprecated CDKTF",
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
        "label": "CloudFormation",
        "icon": "cloudformation",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "CDK",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "SAM",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Terraform / Tofu",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Pulumi",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Crossplane",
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
      "short": "Choose a workflow first",
      "tag": "problem",
      "title": "Choose a workflow first",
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
        "Ask who owns deployments, how changes are reviewed and where state lives. Choose a tool the team can operate and debug."
      ]
    },
    {
      "short": "CloudFormation or CDK",
      "tag": "concept",
      "title": "CloudFormation or CDK",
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
        "Use CloudFormation for direct AWS templates. CDK adds programming languages and constructs before CloudFormation. Both require understanding stack lifecycle."
      ]
    },
    {
      "short": "SAM for serverless focus",
      "tag": "concept",
      "title": "SAM for serverless focus",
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
        "SAM adds concise serverless definitions and a development CLI. Its templates extend CloudFormation; it does not replace AWS identity or permissions."
      ]
    },
    {
      "short": "HCL or general-purpose code",
      "tag": "concept",
      "title": "HCL or general-purpose code",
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
        "Terraform/OpenTofu use HCL and providers. Pulumi offers programming languages and providers. Compare state, licensing, team skills and resource coverage."
      ]
    },
    {
      "short": "Crossplane is a control plane",
      "tag": "concept",
      "title": "Crossplane is a control plane",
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
        "Crossplane builds Kubernetes-based control planes. That operating model differs from running a CLI plan in a pipeline. Account for the platform you must maintain."
      ]
    },
    {
      "short": "Avoid deprecated CDKTF",
      "tag": "recap",
      "title": "Avoid deprecated CDKTF",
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
        "CDK for Terraform was deprecated in December 2025. Avoid it for new learning projects. AWS CDK is a different project; do not confuse the names.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Choose the operating model your team can maintain."
    }
  ]
});
