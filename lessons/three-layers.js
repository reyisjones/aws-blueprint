/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "three-layers",
  "title": "The Three-Layer Pattern",
  "subtitle": "Pipeline YAML chooses triggers, jobs, permissions and approvals. Avoid burying the entire deployment implementation in that file.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Put operations in a script",
      "step": 2
    },
    {
      "text": "Validate the target at the boundary",
      "step": 4
    },
    {
      "text": "Change one layer at a time",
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
        "label": "GitHub YAML",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "GitLab YAML",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "deploy.sh",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "site.yaml",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "AWS APIs",
        "icon": "storage",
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
      "short": "Keep orchestration readable",
      "tag": "problem",
      "title": "Keep orchestration readable",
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
        "Pipeline YAML chooses triggers, jobs, permissions and approvals. Avoid burying the entire deployment implementation in that file."
      ]
    },
    {
      "short": "Put operations in a script",
      "tag": "code",
      "title": "Put operations in a script",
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
        "samples/scripts/deploy.sh exposes preview, execute and publish commands. Different CI platforms can call the same interface."
      ],
      "code": {
        "lang": "bash",
        "title": "Shared deployment interface",
        "text": "bash samples/scripts/deploy.sh preview"
      }
    },
    {
      "short": "Keep resources in IaC",
      "tag": "concept",
      "title": "Keep resources in IaC",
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
        "samples/infra/site.yaml owns the resource definitions. The script submits it; it does not recreate each resource through individual shell commands."
      ]
    },
    {
      "short": "Validate the target at the boundary",
      "tag": "concept",
      "title": "Validate the target at the boundary",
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
        "The script checks EXPECTED_ACCOUNT_ID and AWS_REGION. It refuses to proceed when the active account differs from the expected target."
      ]
    },
    {
      "short": "Return useful evidence",
      "tag": "concept",
      "title": "Return useful evidence",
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
        "The preview writes a machine-readable review and a human-readable summary. The execute path checks hashes before using the saved artifact."
      ]
    },
    {
      "short": "Change one layer at a time",
      "tag": "recap",
      "title": "Change one layer at a time",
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
        "A trigger bug belongs in YAML. A waiter bug belongs in the script. A resource property bug belongs in the template. Follow the first failing layer.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Keep orchestration, deployment operations and resource declarations distinct."
    }
  ]
});
