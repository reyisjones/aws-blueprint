/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "terraform",
  "title": "Terraform & OpenTofu: Plan, Apply, State",
  "subtitle": "The HCL sample models the same private static site. Terraform and OpenTofu use providers to work with service APIs.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Initialize providers",
      "step": 2
    },
    {
      "text": "Save the reviewed plan",
      "step": 4
    },
    {
      "text": "Do not mix state ownership",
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
        "label": "HCL",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Provider",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "State",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Plan",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Apply",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "AWS",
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
      "short": "Use the same workload",
      "tag": "problem",
      "title": "Use the same workload",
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
        "The HCL sample models the same private static site. Terraform and OpenTofu use providers to work with service APIs."
      ]
    },
    {
      "short": "Initialize providers",
      "tag": "code",
      "title": "Initialize providers",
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
        "init installs the providers required by the configuration. Commit the provider lock file; keep state and credentials out of Git."
      ],
      "code": {
        "lang": "bash",
        "title": "Optional HCL sample",
        "text": "cd samples/infra/terraform\ntofu init\ntofu validate"
      }
    },
    {
      "short": "State maps configuration to reality",
      "tag": "concept",
      "title": "State maps configuration to reality",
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
        "State records tracked resource identities and attributes. It can contain sensitive values. Protect its storage and coordinate concurrent writers."
      ]
    },
    {
      "short": "Save the reviewed plan",
      "tag": "code",
      "title": "Save the reviewed plan",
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
        "plan previews changes. Saving the plan lets apply use that reviewed artifact. Treat saved plans as sensitive and short-lived."
      ],
      "code": {
        "lang": "bash",
        "title": "Review then apply",
        "text": "tofu plan -out=site.tfplan\ntofu apply site.tfplan"
      }
    },
    {
      "short": "Choose backend and locking",
      "tag": "concept",
      "title": "Choose backend and locking",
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
        "A shared deployment needs shared, protected state. The S3 backend supports state locking options. Verify support in your chosen tool version before configuration."
      ]
    },
    {
      "short": "Do not mix state ownership",
      "tag": "recap",
      "title": "Do not mix state ownership",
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
        "Use separate stacks for side-by-side examples. Do not let CloudFormation and HCL manage the same bucket. Review destroy before cleanup.",
        "Read the <a href=\"https://developer.hashicorp.com/terraform/cli/commands/plan\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Protect state and apply the plan that was actually reviewed."
    }
  ]
});
