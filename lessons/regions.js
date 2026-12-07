/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "regions",
  "title": "Regions & Availability Zones",
  "subtitle": "A region is a geographic area. Choose it based on your users, requirements and service availability. Do not assume every service is offered everywhere.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Zones isolate failures",
      "step": 2
    },
    {
      "text": "Regional does not mean global",
      "step": 4
    },
    {
      "text": "Match resilience to the workload",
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
        "label": "AWS",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Region A",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "AZ 1",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "AZ 2",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Region B",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Recovery",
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
        "from": "n1"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n0"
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
      "short": "Choose a location",
      "tag": "problem",
      "title": "Choose a location",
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
        "A region is a geographic area. Choose it based on your users, requirements and service availability. Do not assume every service is offered everywhere."
      ]
    },
    {
      "short": "Zones isolate failures",
      "tag": "concept",
      "title": "Zones isolate failures",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n2",
        "n3"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Availability Zones are isolated locations inside a region. Each has one or more data centers. A zone is not another name for a region."
      ]
    },
    {
      "short": "One zone can fail",
      "tag": "concept",
      "title": "One zone can fail",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n2",
        "n3"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Two servers in one zone can share a failure. Spreading replicas across zones can reduce that risk. The application still needs routing and healthy replicas."
      ]
    },
    {
      "short": "Regional does not mean global",
      "tag": "concept",
      "title": "Regional does not mean global",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n1",
        "n4"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Regional resources do not automatically appear in another region. Replication and recovery require explicit design and service-specific configuration."
      ]
    },
    {
      "short": "Select the region in tools",
      "tag": "code",
      "title": "Select the region in tools",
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
        "A CLI region changes where a regional request goes. Use an explicit region for reproducible deployment scripts. Confirm the account separately."
      ],
      "code": {
        "lang": "bash",
        "title": "Configured region",
        "text": "aws configure get region"
      }
    },
    {
      "short": "Match resilience to the workload",
      "tag": "recap",
      "title": "Match resilience to the workload",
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
        "Multi-zone and multi-region designs solve different problems. Start with the availability you need, then account for replication, recovery time and cost.",
        "Read the <a href=\"https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "A zone is inside a region. Resilience needs deliberate design."
    }
  ]
});
