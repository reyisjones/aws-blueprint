/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "monitoring",
  "title": "Monitoring: CloudWatch & CloudTrail",
  "subtitle": "Deployment success describes a change. Monitoring describes what happens afterwards. Decide which signal would reveal a broken site.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Metrics show trends",
      "step": 2
    },
    {
      "text": "Logs explain individual failures",
      "step": 4
    },
    {
      "text": "Correlate time and identity",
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
        "label": "Application",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Metrics",
        "icon": "chart",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Alarm",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Logs",
        "icon": "logs",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CloudTrail",
        "icon": "logs",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Operator",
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
        "from": "n0"
      },
      {
        "id": "e3",
        "to": "n5",
        "from": "n4"
      },
      {
        "id": "e4",
        "to": "n5",
        "from": "n2"
      },
      {
        "id": "e5",
        "to": "n5",
        "from": "n3"
      }
    ]
  },
  "steps": [
    {
      "short": "A green deploy is not health",
      "tag": "problem",
      "title": "A green deploy is not health",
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
        "Deployment success describes a change. Monitoring describes what happens afterwards. Decide which signal would reveal a broken site."
      ]
    },
    {
      "short": "Metrics show trends",
      "tag": "concept",
      "title": "Metrics show trends",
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
        "CloudWatch metrics track numeric measurements. Look at requests, errors and latency over a useful time range."
      ]
    },
    {
      "short": "Alarms need a response",
      "tag": "concept",
      "title": "Alarms need a response",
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
        "An alarm evaluates a metric against configured conditions. Choose a threshold and an action someone can understand."
      ]
    },
    {
      "short": "Logs explain individual failures",
      "tag": "concept",
      "title": "Logs explain individual failures",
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
        "CloudWatch Logs can collect application and service logs. Set retention deliberately. Logging can create storage and ingestion charges."
      ]
    },
    {
      "short": "CloudTrail records API activity",
      "tag": "concept",
      "title": "CloudTrail records API activity",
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
        "CloudTrail helps answer who called an AWS API. Event history includes recent regional management events; data events require separate configuration."
      ]
    },
    {
      "short": "Correlate time and identity",
      "tag": "recap",
      "title": "Correlate time and identity",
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
        "Match the failing deployment time to stack events and API activity. Health signals and audit records answer different questions.",
        "Read the <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Health signals and API audit records solve different questions."
    }
  ]
});
