/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "oidc",
  "title": "Sign In to AWS with OIDC",
  "subtitle": "The workflow requests a short-lived identity token. It exchanges that proof for a temporary AWS role session instead of keeping an access key.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Create the provider once",
      "step": 2
    },
    {
      "text": "An environment changes the subject",
      "step": 4
    },
    {
      "text": "Debug identity before resources",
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
        "label": "Workflow",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "OIDC token",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "IAM provider",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Trust policy",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "STS session",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "AWS action",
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
      "short": "Remove the stored key",
      "tag": "problem",
      "title": "Remove the stored key",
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
        "The workflow requests a short-lived identity token. It exchanges that proof for a temporary AWS role session instead of keeping an access key."
      ]
    },
    {
      "short": "Create the provider once",
      "tag": "concept",
      "title": "Create the provider once",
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
        "The owner registers the GitHub OIDC provider in IAM. The audience in our standard commercial AWS example is sts.amazonaws.com."
      ]
    },
    {
      "short": "Constrain the subject",
      "tag": "concept",
      "title": "Constrain the subject",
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
        "The role trust policy restricts the repository and branch or environment subject. Never trust every repository with an unrestricted wildcard."
      ]
    },
    {
      "short": "An environment changes the subject",
      "tag": "code",
      "title": "An environment changes the subject",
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
        "A job using production has an environment subject. Match it exactly and protect production with reviewers and allowed deployment branches."
      ],
      "code": {
        "lang": "text",
        "title": "Expected production subject",
        "text": "repo:OWNER/aws-blueprint:environment:production"
      }
    },
    {
      "short": "Allow token issuance",
      "tag": "code",
      "title": "Allow token issuance",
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
        "The job needs id-token: write to request an OIDC token. AWS permissions come from IAM, not from that GitHub permission."
      ],
      "code": {
        "lang": "yaml",
        "title": "Job permissions",
        "text": "permissions:\n  contents: read\n  id-token: write"
      }
    },
    {
      "short": "Debug identity before resources",
      "tag": "recap",
      "title": "Debug identity before resources",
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
        "For a federation error, compare issuer, audience and subject. For AccessDenied after sign-in, inspect role permissions and target resource scope.",
        "Read the <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Temporary identity still needs tightly constrained trust and permissions."
    }
  ]
});
