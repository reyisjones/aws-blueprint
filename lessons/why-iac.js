/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "why-iac",
  "title": "Why Infrastructure as Code",
  "subtitle": "A manually created site may work, but can you rebuild it? A repeatable description makes hidden configuration visible.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Declare the desired resources",
      "step": 2
    },
    {
      "text": "Preview before applying",
      "step": 4
    },
    {
      "text": "Code still needs operations",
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
        "label": "Manual change",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Template",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Git review",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Preview",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Stack",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Repeat",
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
      "short": "Clicks leave a memory problem",
      "tag": "problem",
      "title": "Clicks leave a memory problem",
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
        "A manually created site may work, but can you rebuild it? A repeatable description makes hidden configuration visible."
      ]
    },
    {
      "short": "Declare the desired resources",
      "tag": "concept",
      "title": "Declare the desired resources",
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
        "A CloudFormation template describes resources and properties. It becomes an input to a managed stack operation."
      ]
    },
    {
      "short": "Review changes in Git",
      "tag": "concept",
      "title": "Review changes in Git",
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
        "Keep infrastructure beside the application. A pull request lets another person inspect a small change before deployment."
      ]
    },
    {
      "short": "Preview before applying",
      "tag": "concept",
      "title": "Preview before applying",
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
        "Use a change set to review the proposed stack update. A template diff and a deployment preview answer related but different questions."
      ]
    },
    {
      "short": "Keep configuration explicit",
      "tag": "concept",
      "title": "Keep configuration explicit",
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
        "Use parameters for intended environment differences. Avoid editing the same template by hand for every account."
      ]
    },
    {
      "short": "Code still needs operations",
      "tag": "recap",
      "title": "Code still needs operations",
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
        "IaC does not remove costs or failure. Read events, protect data and test recovery. Version control gives you evidence, not automatic safety.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Reviewable infrastructure descriptions make change repeatable."
    }
  ]
});
