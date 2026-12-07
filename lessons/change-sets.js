/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "change-sets",
  "title": "Preview Changes with Change Sets",
  "subtitle": "A change set lists proposed resource changes. Add means a new resource. Creating the preview does not provision the proposed workload.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Modify needs a closer look",
      "step": 2
    },
    {
      "text": "Replacement is an extra risk",
      "step": 4
    },
    {
      "text": "Execute the reviewed identity",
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
        "label": "Add +",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Modify ~",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Remove −",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Replace ⇄",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "No change",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Approval",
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
      "short": "Add means a new resource",
      "tag": "problem",
      "title": "Add means a new resource",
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
      "status": {
        "n0": "add"
      },
      "body": [
        "A change set lists proposed resource changes. Add means a new resource. Creating the preview does not provision the proposed workload."
      ]
    },
    {
      "short": "Modify needs a closer look",
      "tag": "concept",
      "title": "Modify needs a closer look",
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
      "status": {
        "n1": "change"
      },
      "body": [
        "Modify can update properties. Read property details and the Replacement field, not just the top-level action."
      ]
    },
    {
      "short": "Remove affects real data",
      "tag": "concept",
      "title": "Remove affects real data",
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
      "status": {
        "n2": "del"
      },
      "body": [
        "Remove takes a resource out of stack management according to its deletion policy. Check retention and backups before approval."
      ]
    },
    {
      "short": "Replacement is an extra risk",
      "tag": "concept",
      "title": "Replacement is an extra risk",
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
      "status": {
        "n3": "replace"
      },
      "body": [
        "Replacement may create a new resource and retire the old one. Replacement can be True, False or Conditional. Our replacement badge is a teaching symbol."
      ]
    },
    {
      "short": "No changes is a valid outcome",
      "tag": "concept",
      "title": "No changes is a valid outcome",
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
      "status": {
        "n4": "same"
      },
      "body": [
        "An unchanged template can produce an empty change set. Handle that result separately from permission, validation or network failures."
      ]
    },
    {
      "short": "Execute the reviewed identity",
      "tag": "recap",
      "title": "Execute the reviewed identity",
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
      "status": {
        "n5": "wait"
      },
      "body": [
        "Approve the exact change-set ARN and commit. A preview does not guarantee execution success. If the stack changes, create a fresh review.",
        "Read the <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Review replacement risk, then execute the exact reviewed change set.",
      "code": {
        "lang": "bash",
        "title": "Review a change set",
        "text": "aws cloudformation describe-change-set --change-set-name \"$CHANGE_SET_ARN\""
      }
    }
  ]
});
