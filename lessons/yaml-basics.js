/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "yaml-basics",
  "title": "YAML in 10 Minutes",
  "subtitle": "YAML describes values and structure. The CI platform decides what keys such as jobs or stages mean. Valid YAML can still be an invalid pipeline.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Maps use keys",
      "step": 2
    },
    {
      "text": "Quote ambiguous values",
      "step": 4
    },
    {
      "text": "Use two checks",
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
        "label": "Map",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "List",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Scalar",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Indent",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Block",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Parser",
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
      "short": "YAML is data",
      "tag": "problem",
      "title": "YAML is data",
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
        "YAML describes values and structure. The CI platform decides what keys such as jobs or stages mean. Valid YAML can still be an invalid pipeline."
      ]
    },
    {
      "short": "Maps use keys",
      "tag": "code",
      "title": "Maps use keys",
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
        "A map contains key/value pairs. Put a space after the colon. Sibling keys have the same indentation."
      ],
      "code": {
        "lang": "yaml",
        "title": "Map",
        "text": "name: blueprint\npermissions:\n  contents: read"
      }
    },
    {
      "short": "Lists use dashes",
      "tag": "code",
      "title": "Lists use dashes",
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
        "A list is an ordered sequence. A step can be a map inside a list. Indent its properties beneath the same list item."
      ],
      "code": {
        "lang": "yaml",
        "title": "List",
        "text": "steps:\n  - name: Build\n    run: node tools/build_site.js"
      }
    },
    {
      "short": "Quote ambiguous values",
      "tag": "concept",
      "title": "Quote ambiguous values",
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
        "Quote version strings and values containing confusing punctuation. A colon followed by a space inside a plain value can change its meaning."
      ]
    },
    {
      "short": "Keep script newlines",
      "tag": "code",
      "title": "Keep script newlines",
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
        "The literal block marker keeps line breaks. Use it for shell scripts that contain multiple commands. Indentation still determines the block."
      ],
      "code": {
        "lang": "yaml",
        "title": "Script block",
        "text": "run: |\n  node tools/check_es.js\n  node tools/build_site.js"
      }
    },
    {
      "short": "Use two checks",
      "tag": "recap",
      "title": "Use two checks",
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
        "First check YAML syntax. Then check the platform schema and graph. The Playground helps you see both structure mistakes and dependency mistakes.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Valid YAML is only the first check; platform meaning comes next."
    }
  ]
});
