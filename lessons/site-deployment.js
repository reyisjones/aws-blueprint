/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "site-deployment",
  "title": "How This Site Is Deployed",
  "subtitle": "The repository contains .github/workflows/deploy.yml. This lesson describes that implemented pipeline. Its first live AWS run is pending owner bootstrap; no production result is claimed.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Validate before AWS access",
      "step": 2
    },
    {
      "text": "Approval protects production",
      "step": 4
    },
    {
      "text": "Verify before calling it live",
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
        "label": "Validate",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Preview",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Review artifact",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Approve",
        "icon": "shield",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Execute + sync",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Smoke test",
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
        "from": "n2"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n3"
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
      "short": "Read the actual workflow",
      "tag": "problem",
      "title": "Read the actual workflow",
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
        "The repository contains .github/workflows/deploy.yml. This lesson describes that implemented pipeline. Its first live AWS run is pending owner bootstrap; no production result is claimed."
      ]
    },
    {
      "short": "Validate before AWS access",
      "tag": "concept",
      "title": "Validate before AWS access",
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
        "The build job checks content, translations, graphs, contrast and CloudFormation. Pull-request validation receives no cloud deployment session."
      ]
    },
    {
      "short": "Save what will be reviewed",
      "tag": "concept",
      "title": "Save what will be reviewed",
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
        "The preview job builds _site/ and saves its hashes, target account, source commit and change-set ARN. GitHub stores this as the deployment-review artifact."
      ]
    },
    {
      "short": "Approval protects production",
      "tag": "concept",
      "title": "Approval protects production",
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
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "The production environment requires an owner-configured reviewer. The role trust accepts only this repository environment. The setup guide includes both sides."
      ]
    },
    {
      "short": "Use the exact reviewed inputs",
      "tag": "concept",
      "title": "Use the exact reviewed inputs",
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
          "edge": "e3",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "run",
        "n5": "wait"
      },
      "body": [
        "The deploy job downloads the artifact, verifies its manifest, executes the saved change set and publishes only its built files. Empty change sets still allow file publication."
      ]
    },
    {
      "short": "Verify before calling it live",
      "tag": "recap",
      "title": "Verify before calling it live",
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
          "edge": "e4",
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
        "The smoke script checks the title, assets and security headers over HTTPS. See docs/aws-setup.md for owner-run setup and docs/deployment.md for execution and recovery.",
        "Read the <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "This pipeline is implemented; live acceptance waits for the owner-run setup."
    }
  ]
});
