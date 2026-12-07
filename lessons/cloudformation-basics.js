/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "cloudformation-basics",
  "title": "CloudFormation Step by Step",
  "subtitle": "Read samples/infra/site.yaml. It declares the private bucket, origin access control, cache policy, response headers and distribution.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Start at Resources",
      "step": 2
    },
    {
      "text": "Parameters make inputs visible",
      "step": 4
    },
    {
      "text": "Read the outputs",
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
        "label": "Parameters",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Resources",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Properties",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Stack",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Events",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Outputs",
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
      "short": "Open the real template",
      "tag": "problem",
      "title": "Open the real template",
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
        "Read samples/infra/site.yaml. It declares the private bucket, origin access control, cache policy, response headers and distribution."
      ]
    },
    {
      "short": "Start at Resources",
      "tag": "code",
      "title": "Start at Resources",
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
        "Each resource has a logical ID and Type. The logical ID is a template reference, not necessarily the deployed resource name."
      ],
      "code": {
        "lang": "yaml",
        "title": "Resource declaration",
        "text": "Resources:\n  SiteBucket:\n    Type: AWS::S3::Bucket"
      }
    },
    {
      "short": "Properties configure the service",
      "tag": "concept",
      "title": "Properties configure the service",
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
        "Read the resource type reference for allowed properties. Public access blocking and bucket ownership are deliberate settings in our sample."
      ]
    },
    {
      "short": "Parameters make inputs visible",
      "tag": "concept",
      "title": "Parameters make inputs visible",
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
        "Our default deployment needs no domain. Optional parameters add an owned hostname, its certificate and an existing DNS zone."
      ]
    },
    {
      "short": "Wait for the result",
      "tag": "concept",
      "title": "Wait for the result",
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
        "Validate syntax, preview, execute and wait for stack completion. When a resource fails, read its event reason before retrying."
      ]
    },
    {
      "short": "Read the outputs",
      "tag": "recap",
      "title": "Read the outputs",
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
        "Outputs expose the bucket name, distribution ID and site URL. Deployment scripts read these values instead of guessing generated names.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "A template describes resources; a stack manages one deployed instance.",
      "code": {
        "lang": "yaml",
        "title": "Output fragment",
        "text": "Outputs:\n  BucketName:\n    Value: !Ref SiteBucket"
      }
    }
  ]
});
