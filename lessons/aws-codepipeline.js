/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "aws-codepipeline",
  "title": "AWS CodePipeline, CodeBuild & CodeDeploy",
  "subtitle": "CodePipeline coordinates stages and actions. It passes artifacts between integrations rather than running every build command itself.",
  "minutes": 6,
  "level": "Beginner",
  "learn": [
    {
      "text": "Build commands live in buildspec",
      "step": 2
    },
    {
      "text": "Approval must precede execution",
      "step": 4
    },
    {
      "text": "Choose the source deliberately",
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
        "label": "Source",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "CodePipeline",
        "icon": "codepipeline",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "CodeBuild",
        "icon": "codebuild",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Approval",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CloudFormation",
        "icon": "cloudformation",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CodeDeploy",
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
      "short": "Orchestration is one responsibility",
      "tag": "problem",
      "title": "Orchestration is one responsibility",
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
        "CodePipeline coordinates stages and actions. It passes artifacts between integrations rather than running every build command itself."
      ]
    },
    {
      "short": "Build commands live in buildspec",
      "tag": "concept",
      "title": "Build commands live in buildspec",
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
        "CodeBuild runs the install, pre_build, build and post_build phases you define. A finally block runs after its phase commands, including after a command failure."
      ]
    },
    {
      "short": "runOrder creates action groups",
      "tag": "concept",
      "title": "runOrder creates action groups",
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
        "Within a stage, equal runOrder values run in parallel. Larger values wait for earlier action groups. Stage order adds another boundary."
      ]
    },
    {
      "short": "Approval must precede execution",
      "tag": "concept",
      "title": "Approval must precede execution",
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
        "A manual approval and execution action in the same runOrder can start together. Put execution in a later group or a later stage."
      ]
    },
    {
      "short": "CodeDeploy has another purpose",
      "tag": "concept",
      "title": "CodeDeploy has another purpose",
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
        "CodeDeploy automates application deployment to supported compute targets. It is not required to sync this static site to S3. Our sample uses CloudFormation for infrastructure."
      ]
    },
    {
      "short": "Choose the source deliberately",
      "tag": "recap",
      "title": "Choose the source deliberately",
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
        "CodeCommit returned to general availability in November 2025. Our native sample uses a versioned S3 source ZIP. Do not repeat outdated closure advice.",
        "Read the <a href=\"https://docs.aws.amazon.com/codepipeline/latest/userguide/action-requirements.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Stage order and runOrder determine when actions can start."
    }
  ]
});
