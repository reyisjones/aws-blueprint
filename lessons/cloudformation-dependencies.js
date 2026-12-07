/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "cloudformation-dependencies",
  "title": "Dependencies & Outputs",
  "subtitle": "A bucket policy needs a bucket identifier. Referencing the bucket lets CloudFormation infer that dependency.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Ref is type-specific",
      "step": 2
    },
    {
      "text": "DependsOn adds explicit order",
      "step": 4
    },
    {
      "text": "Do not put secrets in outputs",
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
        "label": "Bucket",
        "icon": "s3",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Ref",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "GetAtt",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Policy",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Output",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Import",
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
      "short": "References imply order",
      "tag": "problem",
      "title": "References imply order",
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
        "A bucket policy needs a bucket identifier. Referencing the bucket lets CloudFormation infer that dependency."
      ]
    },
    {
      "short": "Ref is type-specific",
      "tag": "code",
      "title": "Ref is type-specific",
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
        "Ref returns a parameter value or a resource identifier defined by its type. Ref on an S3 bucket returns its name, not its ARN."
      ],
      "code": {
        "lang": "yaml",
        "title": "Bucket policy property",
        "text": "Bucket: !Ref SiteBucket"
      }
    },
    {
      "short": "GetAtt reads an attribute",
      "tag": "code",
      "title": "GetAtt reads an attribute",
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
        "GetAtt selects a supported resource attribute. Our origin uses the bucket RegionalDomainName; its policy uses the bucket Arn."
      ],
      "code": {
        "lang": "yaml",
        "title": "Origin property",
        "text": "DomainName: !GetAtt SiteBucket.RegionalDomainName"
      }
    },
    {
      "short": "DependsOn adds explicit order",
      "tag": "concept",
      "title": "DependsOn adds explicit order",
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
        "Use DependsOn for ordering that references do not capture. Do not add it to every resource: unnecessary dependencies remove parallelism."
      ]
    },
    {
      "short": "Export a deliberate interface",
      "tag": "concept",
      "title": "Export a deliberate interface",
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
        "A stack output can be exported and imported by another stack. Classic ImportValue references are constrained by account and region and couple stack lifecycles."
      ]
    },
    {
      "short": "Do not put secrets in outputs",
      "tag": "recap",
      "title": "Do not put secrets in outputs",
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
        "Outputs are useful interfaces for names and IDs. Keep secrets out of templates, outputs, logs and screenshots.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ref.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "References carry values and also establish dependencies."
    }
  ]
});
