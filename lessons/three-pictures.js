/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "three-pictures",
  "title": "Three Kinds of Pictures",
  "subtitle": "A picture is useful when it answers one question. Do you need file structure, execution order or infrastructure relationships?",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "A YAML tree shows nesting",
      "step": 2
    },
    {
      "text": "An infrastructure graph shows resources",
      "step": 4
    },
    {
      "text": "Switch pictures deliberately",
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
        "label": "YAML tree",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Jobs",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Resources",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Parser",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Scheduler",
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
        "to": "n3",
        "from": "n0"
      },
      {
        "id": "e1",
        "to": "n4",
        "from": "n1"
      },
      {
        "id": "e2",
        "to": "n5",
        "from": "n2"
      }
    ]
  },
  "steps": [
    {
      "short": "Choose the question",
      "tag": "problem",
      "title": "Choose the question",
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
        "A picture is useful when it answers one question. Do you need file structure, execution order or infrastructure relationships?"
      ]
    },
    {
      "short": "A YAML tree shows nesting",
      "tag": "concept",
      "title": "A YAML tree shows nesting",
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
        "The YAML tree tells you which mapping owns a property. It helps spot a needs key placed under the wrong parent."
      ]
    },
    {
      "short": "A pipeline graph shows prerequisites",
      "tag": "concept",
      "title": "A pipeline graph shows prerequisites",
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
        "Jobs are nodes and dependencies are arrows. Parallel branches and approval gates are easier to see than in a long file."
      ]
    },
    {
      "short": "An infrastructure graph shows resources",
      "tag": "concept",
      "title": "An infrastructure graph shows resources",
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
        "An S3 bucket and a CloudFront distribution are resources, not jobs. Their relationships explain the workload after deployment."
      ]
    },
    {
      "short": "Do not infer a network from needs",
      "tag": "concept",
      "title": "Do not infer a network from needs",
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
        "An arrow from lint to deploy means scheduling, not network traffic. Read each drawing legend before tracing a failure."
      ]
    },
    {
      "short": "Switch pictures deliberately",
      "tag": "recap",
      "title": "Switch pictures deliberately",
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
        "Fix structure errors in the file view, ordering errors in the job graph and service access errors in the architecture view.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Structure, scheduling and architecture need different pictures."
    }
  ]
});
