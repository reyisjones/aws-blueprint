/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "environments",
  "title": "Dev, Test & Prod with Multiple Accounts",
  "subtitle": "Different accounts provide strong boundaries for development and production. Name the owner and purpose of each account.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Promote the same release",
      "step": 2
    },
    {
      "text": "Approve the production change",
      "step": 4
    },
    {
      "text": "Keep evidence across promotions",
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
        "label": "Git commit",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Dev account",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Test account",
        "icon": "card",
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
        "label": "Prod account",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Audit",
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
        "to": "n3",
        "from": "n2"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n3"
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
      "short": "Separate environments deliberately",
      "tag": "problem",
      "title": "Separate environments deliberately",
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
        "Different accounts provide strong boundaries for development and production. Name the owner and purpose of each account."
      ]
    },
    {
      "short": "Promote the same release",
      "tag": "concept",
      "title": "Promote the same release",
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
        "Build once and promote a reviewed artifact. Use configuration inputs for environment differences instead of rebuilding unknown content."
      ]
    },
    {
      "short": "Use a role per target",
      "tag": "concept",
      "title": "Use a role per target",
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
        "Give each target account its own constrained deployment role. A development workflow should not automatically receive production access."
      ]
    },
    {
      "short": "Approve the production change",
      "tag": "concept",
      "title": "Approve the production change",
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
        "Review the target account and preview together. Apply required reviewers and branch restrictions before issuing a production session."
      ]
    },
    {
      "short": "Guardrails complement IAM",
      "tag": "concept",
      "title": "Guardrails complement IAM",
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
          "edge": "e3",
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
        "Organizations policies can restrict member accounts. IAM permissions still need to allow the deployment. Guardrails are not a substitute for role design."
      ]
    },
    {
      "short": "Keep evidence across promotions",
      "tag": "recap",
      "title": "Keep evidence across promotions",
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
          "edge": "e4",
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
        "Record commit, artifact hashes, reviewer and stack result for every target. A successful dev run is evidence, not a guarantee about production.",
        "Read the <a href=\"https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Promote a reviewed release through separately scoped accounts."
    }
  ]
});
