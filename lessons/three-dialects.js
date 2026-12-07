/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "three-dialects",
  "title": "One Pipeline, Three Dialects",
  "subtitle": "The intent is validate, preview, approve, execute and verify. Keep that sentence while translating platform-specific syntax.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "GitHub spells dependencies needs",
      "step": 2
    },
    {
      "text": "GitLab combines stages and needs",
      "step": 4
    },
    {
      "text": "Compare graphs, then policies",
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
        "label": "Intent",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "GitHub",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "CodePipeline",
        "icon": "codepipeline",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "GitLab",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Script",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Template",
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
        "from": "n0"
      },
      {
        "id": "e2",
        "to": "n3",
        "from": "n0"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n1"
      },
      {
        "id": "e4",
        "to": "n4",
        "from": "n2"
      },
      {
        "id": "e5",
        "to": "n4",
        "from": "n3"
      },
      {
        "id": "e6",
        "to": "n5",
        "from": "n4"
      }
    ]
  },
  "steps": [
    {
      "short": "Write the intent first",
      "tag": "problem",
      "title": "Write the intent first",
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
        "The intent is validate, preview, approve, execute and verify. Keep that sentence while translating platform-specific syntax."
      ]
    },
    {
      "short": "GitHub spells dependencies needs",
      "tag": "concept",
      "title": "GitHub spells dependencies needs",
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
        "GitHub jobs use needs for predecessors and runs-on for runners. Environment reviewers provide a service-side approval."
      ]
    },
    {
      "short": "AWS spells groups runOrder",
      "tag": "concept",
      "title": "AWS spells groups runOrder",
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
        "CodePipeline orders stages and action groups. A CodeBuild action can run the same script while a CloudFormation action can manage a stack."
      ]
    },
    {
      "short": "GitLab combines stages and needs",
      "tag": "concept",
      "title": "GitLab combines stages and needs",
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
        "GitLab has default stage ordering and explicit needs. A blocking manual deployment must not be configured as an optional job."
      ]
    },
    {
      "short": "Keep the lower layers stable",
      "tag": "concept",
      "title": "Keep the lower layers stable",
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
        "Use one script contract and one template. Translation should not quietly change the account, workload or review requirement."
      ]
    },
    {
      "short": "Compare graphs, then policies",
      "tag": "recap",
      "title": "Compare graphs, then policies",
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
        "Matching graphs help you compare ordering. Also compare permissions, artifact retention and real approval settings; the graph cannot prove those match.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Translate the intent and verify platform-specific behavior."
    }
  ]
});
