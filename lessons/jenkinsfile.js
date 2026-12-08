/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jenkinsfile",
  "title": "Your First Jenkinsfile",
  "subtitle": "A Jenkinsfile uses a Groovy-based Pipeline language, not YAML. Select Pipeline from SCM and the Jenkinsfile path so code review covers the automation too.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "Read the outer structure",
      "step": 2
    },
    {
      "text": "Build the public files",
      "step": 4
    },
    {
      "text": "Read the complete example",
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
        "y": 100,
        "w": 160,
        "h": 76,
        "label": "Checkout",
        "icon": "git",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 210,
        "y": 100,
        "w": 160,
        "h": 76,
        "label": "Build",
        "icon": "terminal",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 400,
        "y": 100,
        "w": 160,
        "h": 76,
        "label": "Test",
        "icon": "check",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 590,
        "y": 100,
        "w": 160,
        "h": 76,
        "label": "Archive",
        "icon": "storage",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 400,
        "y": 350,
        "w": 160,
        "h": 76,
        "label": "Failure",
        "icon": "logs",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 780,
        "y": 350,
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
        "from": "n2"
      },
      {
        "id": "e4",
        "to": "n5",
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
      "short": "Store the pipeline in Git",
      "tag": "problem",
      "title": "Store the pipeline in Git",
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
        "A Jenkinsfile uses a Groovy-based Pipeline language, not YAML. Select Pipeline from SCM and the Jenkinsfile path so code review covers the automation too."
      ]
    },
    {
      "short": "Read the outer structure",
      "tag": "code",
      "title": "Read the outer structure",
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
        "n1"
      ],
      "flows": [],
      "status": {
        "n0": "ok",
        "n1": "wait",
        "n2": "wait",
        "n3": "wait",
        "n4": "wait",
        "n5": "wait"
      },
      "body": [
        "Declarative Pipeline has a pipeline block, an agent and stages. The sample assumes a configured linux-node agent with Git, Node 24 and Python 3."
      ],
      "code": {
        "lang": "groovy",
        "title": "Declarative skeleton",
        "text": "pipeline {\n  agent { label 'linux-node' }\n  stages {\n    stage('Build') {\n      steps { echo 'Ready to build' }\n    }\n  }\n}"
      }
    },
    {
      "short": "Check out the reviewed revision",
      "tag": "code",
      "title": "Check out the reviewed revision",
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
        "Use checkout scm in an SCM-backed job. With skipDefaultCheckout(), this explicit checkout avoids doing the same work twice."
      ],
      "code": {
        "lang": "groovy",
        "title": "Checkout stage",
        "text": "stage('Checkout') {\n  steps { checkout scm }\n}"
      }
    },
    {
      "short": "Build the public files",
      "tag": "code",
      "title": "Build the public files",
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
        "Stages execute in order unless you introduce parallel branches. Run the existing allowlist build rather than archiving the entire repository."
      ],
      "code": {
        "lang": "groovy",
        "title": "Build stage",
        "text": "stage('Build') {\n  steps { sh 'node tools/build_site.js' }\n}"
      }
    },
    {
      "short": "Fail when checks fail",
      "tag": "code",
      "title": "Fail when checks fail",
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
        "n4"
      ],
      "flows": [
        {
          "edge": "e3",
          "kind": "error"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "fail",
        "n3": "skip",
        "n4": "fail",
        "n5": "wait"
      },
      "body": [
        "A nonzero sh exit normally fails the step and prevents later normal stages. Do not append || true to required checks: that can turn a failed test into a successful pipeline."
      ],
      "code": {
        "lang": "groovy",
        "title": "Test stage",
        "text": "stage('Test') {\n  steps {\n    sh 'node tools/check_content.js'\n    sh 'node tools/check_es.js'\n  }\n}"
      }
    },
    {
      "short": "Archive a successful build",
      "tag": "code",
      "title": "Archive a successful build",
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
        "n4": "skip",
        "n5": "wait"
      },
      "body": [
        "Save the reviewed output for inspection. Fingerprinting records file identities; it does not approve a release or deploy it."
      ],
      "code": {
        "lang": "groovy",
        "title": "Archive stage",
        "text": "stage('Archive') {\n  steps {\n    archiveArtifacts artifacts: '_site/**', fingerprint: true\n  }\n}"
      }
    },
    {
      "short": "Clean up on failure too",
      "tag": "code",
      "title": "Clean up on failure too",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n4",
        "n5"
      ],
      "flows": [
        {
          "edge": "e5",
          "kind": "error"
        }
      ],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "fail",
        "n3": "skip",
        "n4": "fail",
        "n5": "run"
      },
      "body": [
        "Use post always for workspace cleanup after either result. Archive needed diagnostics before deleting files. deleteDir removes the current workspace directory."
      ],
      "code": {
        "lang": "groovy",
        "title": "Post-run cleanup",
        "text": "post {\n  always { deleteDir() }\n}"
      }
    },
    {
      "short": "Read the complete example",
      "tag": "recap",
      "title": "Read the complete example",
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
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "flows": [],
      "status": {
        "n0": "ok",
        "n1": "ok",
        "n2": "ok",
        "n3": "ok",
        "n4": "skip",
        "n5": "ok"
      },
      "body": [
        "The sample completed a real Jenkins 2.580.3 run on December 8, 2026: all stages passed, 118 files were archived and workspace cleanup was verified. Read the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/docs/jenkins-validation.md\" target=\"_blank\" rel=\"noopener noreferrer\">validation report</a>. Use the cheatsheet and Practice to review the pipeline.",
        "Read the <a href=\"https://www.jenkins.io/doc/book/pipeline/jenkinsfile/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-cleanup\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "Version the pipeline, fail on failed checks and archive only built output."
    }
  ]
});
