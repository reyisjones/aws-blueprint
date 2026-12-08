/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jenkins-controls",
  "title": "Jenkins: Parallel Work, Gates & Cleanup",
  "subtitle": "Two independent checks can share a parallel stage. A later stage waits for that parallel stage to finish; parallel work still needs enough agent capacity.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "Fork independent checks",
      "step": 2
    },
    {
      "text": "Filter the intended branch",
      "step": 4
    },
    {
      "text": "Debug the first failing branch",
      "step": 8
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
        "x": 20,
        "y": 240,
        "w": 160,
        "h": 76,
        "label": "Checkout",
        "icon": "git",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 210,
        "y": 80,
        "w": 160,
        "h": 76,
        "label": "Lint",
        "icon": "check",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 210,
        "y": 400,
        "w": 160,
        "h": 76,
        "label": "Test",
        "icon": "check",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 400,
        "y": 240,
        "w": 160,
        "h": 76,
        "label": "Approve",
        "icon": "shield",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 590,
        "y": 240,
        "w": 160,
        "h": 76,
        "label": "Deploy",
        "icon": "terminal",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 780,
        "y": 240,
        "w": 160,
        "h": 76,
        "label": "Cleanup",
        "icon": "layers",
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
      "short": "Separate order from concurrency",
      "tag": "problem",
      "title": "Separate order from concurrency",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n0",
        "n1",
        "n2"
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
        "Two independent checks can share a parallel stage. A later stage waits for that parallel stage to finish; parallel work still needs enough agent capacity."
      ]
    },
    {
      "short": "Fork independent checks",
      "tag": "code",
      "title": "Fork independent checks",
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
        "n2"
      ],
      "flows": [
        {
          "edge": "e0",
          "kind": "deploy"
        },
        {
          "edge": "e1",
          "kind": "deploy"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "run",
        "n2": "run",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Here Lint and Test can overlap. Their commands read source files and do not write the same output directory."
      ],
      "code": {
        "lang": "groovy",
        "title": "Parallel checks fragment",
        "text": "stage('Checks') {\n  parallel {\n    stage('Lint') { steps { sh 'node tools/check_security.js' } }\n    stage('Test') { steps { sh 'node tools/check_pipelines.js' } }\n  }\n}"
      }
    },
    {
      "short": "Join before releasing",
      "tag": "concept",
      "title": "Join before releasing",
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
        "n2",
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
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Keep deployment outside the parallel block. Placing Deploy beside Test makes them concurrent and can release before test results are known."
      ]
    },
    {
      "short": "Filter the intended branch",
      "tag": "code",
      "title": "Filter the intended branch",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n3",
        "n4"
      ],
      "flows": [],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "In a Multibranch Pipeline, when { branch main } can restrict a release stage. This condition is useful routing, but access control must also protect the branch and job configuration."
      ],
      "code": {
        "lang": "groovy",
        "title": "Branch condition fragment",
        "text": "when { branch 'main' }"
      }
    },
    {
      "short": "Pause for a named reviewer",
      "tag": "code",
      "title": "Pause for a named reviewer",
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
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Use a stage input directive and a submitter restriction for a production gate. Jenkins administrators can still respond; configure permissions around the job too."
      ],
      "code": {
        "lang": "groovy",
        "title": "Approval stage fragment",
        "text": "stage('Release') {\n  options { timeout(time: 10, unit: 'MINUTES') }\n  input {\n    message 'Publish the reviewed artifact?'\n    submitter 'release-managers'\n  }\n  steps { echo 'Approved; deployment belongs here' }\n}"
      }
    },
    {
      "short": "Do not occupy an agent while waiting",
      "tag": "concept",
      "title": "Do not occupy an agent while waiting",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n3",
        "n4"
      ],
      "flows": [],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "For scarce deployment agents, use top-level agent none and per-stage agents. Stage input runs before allocating that stage agent; a top-level agent would still be held."
      ]
    },
    {
      "short": "Handle completion deliberately",
      "tag": "concept",
      "title": "Handle completion deliberately",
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
        "n5": "run"
      },
      "body": [
        "post always runs after success, failure or abort. Only release from the normal, gated path. A success notification is not a substitute for checking the live site."
      ]
    },
    {
      "short": "Debug the first failing branch",
      "tag": "recap",
      "title": "Debug the first failing branch",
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
        "n2",
        "n3",
        "n4"
      ],
      "flows": [],
      "status": {
        "n0": "ok",
        "n1": "fail",
        "n2": "ok",
        "n3": "skip",
        "n4": "skip",
        "n5": "ok"
      },
      "body": [
        "Inspect the failing check before investigating skipped deployment. The Jenkins parallel exercise asks you to move release behind the join.",
        "Read the <a href=\"https://www.jenkins.io/doc/book/pipeline/syntax/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-parallel\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "Parallel checks must join before a gated deployment."
    }
  ]
});
