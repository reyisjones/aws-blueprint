/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "gitlab-ci",
  "title": "GitLab CI",
  "subtitle": "GitLab reads .gitlab-ci.yml. Jobs use script commands and can be grouped into stages. Validate with GitLab CI Lint as well as the Playground.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Stage order adds waiting",
      "step": 2
    },
    {
      "text": "Make the manual gate blocking",
      "step": 4
    },
    {
      "text": "Reuse the shell layer",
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
        "label": "Commit",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Stages",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Job",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Needs",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Manual",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "AWS STS",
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
      "short": "Start with the root file",
      "tag": "problem",
      "title": "Start with the root file",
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
        "GitLab reads .gitlab-ci.yml. Jobs use script commands and can be grouped into stages. Validate with GitLab CI Lint as well as the Playground."
      ]
    },
    {
      "short": "Stage order adds waiting",
      "tag": "concept",
      "title": "Stage order adds waiting",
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
        "Without explicit needs, jobs generally wait for earlier stages. Jobs in the same stage can run in parallel."
      ]
    },
    {
      "short": "Needs can shorten the path",
      "tag": "concept",
      "title": "Needs can shorten the path",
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
        "Use needs to state actual prerequisites. Do not accidentally allow publishing before a required test has passed."
      ]
    },
    {
      "short": "Make the manual gate blocking",
      "tag": "code",
      "title": "Make the manual gate blocking",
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
        "n3": "run",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "A manual job can be optional depending on its configuration. Set allow_failure: false for the deployment approval that must block progress."
      ],
      "code": {
        "lang": "yaml",
        "title": "Blocking manual job fragment",
        "text": "deploy:\n  when: manual\n  allow_failure: false"
      }
    },
    {
      "short": "Use ID tokens for AWS",
      "tag": "concept",
      "title": "Use ID tokens for AWS",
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
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Configure id_tokens and a matching IAM provider/trust policy. Use a temporary STS session; do not use removed legacy JWT variables."
      ]
    },
    {
      "short": "Reuse the shell layer",
      "tag": "recap",
      "title": "Reuse the shell layer",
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
        "Our GitLab sample calls the same deploy.sh interface. Preserve review artifacts between preview and the manual deployment job.",
        "Read the <a href=\"https://docs.gitlab.com/ci/yaml/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Use an explicitly blocking manual job for a required approval."
    }
  ]
});
