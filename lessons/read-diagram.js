/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "read-diagram",
  "title": "Read an Architecture Diagram",
  "subtitle": "A diagram is a model. Decide whether it explains requests, resources or deployment order before following its arrows.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Read the boxes",
      "step": 2
    },
    {
      "text": "Find trust boundaries",
      "step": 4
    },
    {
      "text": "Check what was omitted",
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
        "label": "Browser",
        "icon": "app",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "CloudFront",
        "icon": "cloudfront",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "S3",
        "icon": "s3",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "IAM",
        "icon": "iam",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Pipeline",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Boundary",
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
        "to": "n2",
        "from": "n4"
      }
    ]
  },
  "steps": [
    {
      "short": "Ask what the picture answers",
      "tag": "problem",
      "title": "Ask what the picture answers",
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
        "A diagram is a model. Decide whether it explains requests, resources or deployment order before following its arrows."
      ]
    },
    {
      "short": "Read the boxes",
      "tag": "concept",
      "title": "Read the boxes",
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
        "Name each component and its responsibility. In our site, S3 stores files and CloudFront serves cached responses."
      ]
    },
    {
      "short": "Read the arrow direction",
      "tag": "concept",
      "title": "Read the arrow direction",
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
        "Trace a visitor request from browser to CloudFront to the origin. A relationship arrow is not always a network connection. Read its label."
      ]
    },
    {
      "short": "Find trust boundaries",
      "tag": "concept",
      "title": "Find trust boundaries",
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
        "A private bucket and a public website can coexist. Identify which identity can cross the boundary and what the policy allows."
      ]
    },
    {
      "short": "Keep deployment separate",
      "tag": "concept",
      "title": "Keep deployment separate",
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
        "The pipeline uploads files. Visitors fetch files. Those paths have different identities and permissions; draw them separately when troubleshooting."
      ]
    },
    {
      "short": "Check what was omitted",
      "tag": "recap",
      "title": "Check what was omitted",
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
        "Ask where DNS, certificates, permissions and monitoring appear. A simple diagram is useful only when you know its scope.",
        "Read the <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Read responsibility, direction and boundary before following an arrow."
    }
  ]
});
