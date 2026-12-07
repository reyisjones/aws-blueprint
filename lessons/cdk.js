/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "cdk",
  "title": "AWS CDK: Code That Becomes CloudFormation",
  "subtitle": "AWS CDK lets you describe infrastructure using programming languages. Our TypeScript sample uses low-level constructs to mirror the YAML resource types.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Constructs build a model",
      "step": 2
    },
    {
      "text": "Bootstrap is separate setup",
      "step": 4
    },
    {
      "text": "Compare the same architecture",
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
        "label": "TypeScript",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Constructs",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Synthesis",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Template",
        "icon": "globe",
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
      "short": "Start from code",
      "tag": "problem",
      "title": "Start from code",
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
        "AWS CDK lets you describe infrastructure using programming languages. Our TypeScript sample uses low-level constructs to mirror the YAML resource types."
      ]
    },
    {
      "short": "Constructs build a model",
      "tag": "concept",
      "title": "Constructs build a model",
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
        "A construct adds infrastructure to the application model. Higher-level constructs can create several resources; inspect what they synthesize."
      ]
    },
    {
      "short": "Synthesize before deploying",
      "tag": "code",
      "title": "Synthesize before deploying",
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
        "cdk synth produces CloudFormation templates. Local synthesis is a useful check and is not proof of a successful cloud deployment."
      ],
      "code": {
        "lang": "bash",
        "title": "Optional CDK sample",
        "text": "cd samples/infra/cdk\nnpm ci\nnpm run synth"
      }
    },
    {
      "short": "Bootstrap is separate setup",
      "tag": "concept",
      "title": "Bootstrap is separate setup",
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
        "Typical CDK deployments use bootstrap resources in the target account and region. Review their roles and permissions before creating them."
      ]
    },
    {
      "short": "CloudFormation still deploys",
      "tag": "concept",
      "title": "CloudFormation still deploys",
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
        "CDK submits a synthesized stack to CloudFormation. Stack events, resource replacement and rollback still matter."
      ]
    },
    {
      "short": "Compare the same architecture",
      "tag": "recap",
      "title": "Compare the same architecture",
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
        "Read site.ts beside site.yaml. Follow the bucket, OAC and distribution references. Code organization changes; the deployed responsibilities stay recognizable.",
        "Read the <a href=\"https://docs.aws.amazon.com/cdk/v2/guide/deploy.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "CDK code becomes CloudFormation before AWS resources are provisioned."
    }
  ]
});
