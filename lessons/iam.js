/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "iam",
  "title": "Identity: IAM Users, Roles & Policies",
  "subtitle": "Authentication identifies a caller. Authorization determines what it can do. A successful login can still be followed by AccessDenied.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Prefer temporary access",
      "step": 2
    },
    {
      "text": "Permissions control actions",
      "step": 4
    },
    {
      "text": "Grant only the needed scope",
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
        "label": "Person",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Federation",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Role",
        "icon": "iam",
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
        "label": "Permissions",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Resource",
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
        "from": "n1"
      },
      {
        "id": "e2",
        "to": "n2",
        "from": "n3"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n2"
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
      "short": "Separate who from what",
      "tag": "problem",
      "title": "Separate who from what",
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
        "Authentication identifies a caller. Authorization determines what it can do. A successful login can still be followed by AccessDenied."
      ]
    },
    {
      "short": "Prefer temporary access",
      "tag": "concept",
      "title": "Prefer temporary access",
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
        "Use federation for people and roles for workloads. IAM users exist, but long-lived user keys are not required for this pipeline."
      ]
    },
    {
      "short": "Trust controls assumption",
      "tag": "concept",
      "title": "Trust controls assumption",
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
        "A role trust policy names who may assume the role. OIDC trust conditions restrict the repository and subject."
      ]
    },
    {
      "short": "Permissions control actions",
      "tag": "code",
      "title": "Permissions control actions",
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
        "An identity policy can allow selected actions on selected resources. Some actions require a wildcard resource; check the service authorization reference."
      ],
      "code": {
        "lang": "json",
        "title": "Permission statement fragment",
        "text": "{\"Effect\":\"Allow\",\"Action\":\"s3:GetObject\",\"Resource\":\"arn:aws:s3:::EXAMPLE-BUCKET/*\"}"
      }
    },
    {
      "short": "A deny can block an allow",
      "tag": "concept",
      "title": "A deny can block an allow",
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
        "An explicit deny overrides an allow. Organization guardrails, boundaries and resource policies can also affect a request. Debug the full policy context."
      ]
    },
    {
      "short": "Grant only the needed scope",
      "tag": "recap",
      "title": "Grant only the needed scope",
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
        "Give the pipeline only the stack and publishing access it needs. Separate its role from the role CloudFormation uses to provision resources.",
        "Read the <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Trust lets a caller assume a role; permissions limit what the session can do."
    }
  ]
});
