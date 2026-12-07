/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "aws-hierarchy",
  "title": "Where Things Live in AWS",
  "subtitle": "An AWS account owns resources and separates access and costs. You can read this whole course without creating one. Optional deployments can cost money.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "Protect the root user",
      "step": 2
    },
    {
      "text": "Guardrails are not permissions",
      "step": 4
    },
    {
      "text": "Name the target precisely",
      "step": 8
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
        "label": "Organization",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "OU",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Account",
        "icon": "account",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Region",
        "icon": "region",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Resource",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Tags",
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
      "short": "Start with one account",
      "tag": "problem",
      "title": "Start with one account",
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
        "An AWS account owns resources and separates access and costs. You can read this whole course without creating one. Optional deployments can cost money."
      ]
    },
    {
      "short": "Protect the root user",
      "tag": "concept",
      "title": "Protect the root user",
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
        "The account root user has powerful access. Protect it with MFA. Use federated sign-in and temporary credentials for daily work. Never create an access key just to follow this course."
      ]
    },
    {
      "short": "An organization groups accounts",
      "tag": "concept",
      "title": "An organization groups accounts",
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
        "n1"
      ],
      "flows": [],
      "status": {},
      "body": [
        "AWS Organizations manages multiple accounts. An organizational unit, or OU, groups accounts for governance. A standalone account does not need an organization."
      ]
    },
    {
      "short": "Guardrails are not permissions",
      "tag": "concept",
      "title": "Guardrails are not permissions",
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
        "A service control policy can limit permissions in member accounts. It does not grant access. An IAM policy must still allow the requested action."
      ]
    },
    {
      "short": "Check the region",
      "tag": "concept",
      "title": "Check the region",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n3",
        "n4"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Many resources belong to a region. Some services have global scope. A resource that seems missing may be in another account or region."
      ]
    },
    {
      "short": "Tags describe resources",
      "tag": "concept",
      "title": "Tags describe resources",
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
        "Tags are key/value metadata, such as environment=dev. They are not a universal lifecycle container. Deleting a tag does not delete all resources that share it."
      ]
    },
    {
      "short": "Verify before changing anything",
      "tag": "code",
      "title": "Verify before changing anything",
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
        "Check the active identity before running a deployment. The account in the response must be your intended target. Also review the selected region and cost notes."
      ],
      "code": {
        "lang": "bash",
        "title": "Identity check",
        "text": "aws sts get-caller-identity"
      }
    },
    {
      "short": "Name the target precisely",
      "tag": "recap",
      "title": "Name the target precisely",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n2",
        "n3",
        "n4"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Before deploying, name the account, region and stack. Keep dev separate from production. Review billing and remove learning resources when finished.",
        "Read the <a href=\"https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "An account and region identify the deployment target; tags describe it."
    }
  ]
});
