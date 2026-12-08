/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jobs-needs",
  "title": "Jobs, Needs & Stages",
  "subtitle": "Group related commands in a job. A dependency says when that job is eligible to run; it does not automatically move files between machines.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Independent jobs can overlap",
      "step": 2
    },
    {
      "text": "Stages add grouping and order",
      "step": 4
    },
    {
      "text": "Artifacts carry files",
      "step": 6
    }
  ],
  "legend": [
    {
      "kind": "deploy",
      "label": "job dependencies"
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
        "label": "Build",
        "icon": "terminal",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Lint",
        "icon": "check",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Test",
        "icon": "check",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Join",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Approval",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Deploy",
        "icon": "terminal",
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
        "from": "n1"
      },
      {
        "id": "e3",
        "to": "n3",
        "from": "n2"
      },
      {
        "id": "e4",
        "to": "n4",
        "from": "n3"
      },
      {
        "id": "e5",
        "to": "n5",
        "from": "n4"
      }
    ]
  },
  "steps": [
    {
      "short": "A job is a unit of work",
      "tag": "problem",
      "title": "A job is a unit of work",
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
        "n0": "run",
        "n1": "wait",
        "n2": "wait",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Group related commands in a job. A dependency says when that job is eligible to run; it does not automatically move files between machines."
      ]
    },
    {
      "short": "Independent jobs can overlap",
      "tag": "concept",
      "title": "Independent jobs can overlap",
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
      "flows": [
        {
          "edge": "e0",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "run",
        "n2": "wait",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Two jobs that need only build can run in parallel. Adding an unnecessary dependency makes the pipeline slower."
      ]
    },
    {
      "short": "Join all required checks",
      "tag": "code",
      "title": "Join all required checks",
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
      "flows": [
        {
          "edge": "e1",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "run",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "A deployment should depend on every required check. Depending only on test can leave lint outside the deployment decision."
      ],
      "code": {
        "lang": "yaml",
        "title": "GitHub dependency fragment",
        "text": "deploy:\n  needs: [lint, test]\n  runs-on: ubuntu-latest"
      }
    },
    {
      "short": "Stages add grouping and order",
      "tag": "concept",
      "title": "Stages add grouping and order",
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
      "flows": [
        {
          "edge": "e2",
          "kind": "deploy"
        },
        {
          "edge": "e3",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "run",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "GitLab stage order adds default waiting rules. CodePipeline stage order and runOrder define action groups. Read the platform rules, not just indentation."
      ]
    },
    {
      "short": "Cycles cannot start",
      "tag": "concept",
      "title": "Cycles cannot start",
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
      "flows": [
        {
          "edge": "e4",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "If build needs deploy and deploy needs build, neither is ready. A red loop in the graph identifies that dependency cycle."
      ]
    },
    {
      "short": "Artifacts carry files",
      "tag": "recap",
      "title": "Artifacts carry files",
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
      "flows": [
        {
          "edge": "e5",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "ok",
        "n5": "ok"
      },
      "body": [
        "Use explicit artifact upload and download between jobs. Keep the reviewed build tied to the commit throughout the deployment.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Dependencies order work; artifacts move files."
    }
  ]
});
