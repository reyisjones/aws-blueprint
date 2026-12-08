/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jenkins-fundamentals",
  "title": "Jenkins: Controller, Agents & Triggers",
  "subtitle": "Jenkins is an automation server you operate. The course runs without it; an optional lab needs a separate server. Compare its maintenance needs with hosted CI services.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "The controller coordinates",
      "step": 2
    },
    {
      "text": "Agents execute steps",
      "step": 4
    },
    {
      "text": "Trace a queued build",
      "step": 8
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
        "label": "Git repository",
        "icon": "git",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Controller",
        "icon": "server",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Queue",
        "icon": "pipeline",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Agent",
        "icon": "server",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Workspace",
        "icon": "sheet",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Plugins",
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
        "from": "n3"
      },
      {
        "id": "e4",
        "to": "n1",
        "from": "n5"
      }
    ]
  },
  "steps": [
    {
      "short": "Choose the operating model",
      "tag": "problem",
      "title": "Choose the operating model",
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
      "status": {},
      "body": [
        "Jenkins is an automation server you operate. The course runs without it; an optional lab needs a separate server. Compare its maintenance needs with hosted CI services."
      ]
    },
    {
      "short": "The controller coordinates",
      "tag": "concept",
      "title": "The controller coordinates",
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
          "kind": "request"
        },
        {
          "edge": "e4",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "The controller stores job configuration, schedules work and presents results. Follow the arrows from the repository through the controller to the queue."
      ]
    },
    {
      "short": "A trigger requests a run",
      "tag": "concept",
      "title": "A trigger requests a run",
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
      "status": {},
      "body": [
        "A manual action, configured webhook or polling schedule can request a build. A webhook needs a reachable endpoint and repository integration; a localhost-only lab uses Build Now."
      ]
    },
    {
      "short": "Agents execute steps",
      "tag": "code",
      "title": "Agents execute steps",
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
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "An agent provides tools and executor slots. A label selects eligible agents. A queued run may be waiting for a matching online agent, not failing to parse its Jenkinsfile."
      ],
      "code": {
        "lang": "groovy",
        "title": "Agent selection fragment",
        "text": "agent { label 'linux-node' }"
      }
    },
    {
      "short": "A workspace holds files",
      "tag": "concept",
      "title": "A workspace holds files",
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
      "flows": [
        {
          "edge": "e2",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Checkout puts the selected revision into an agent workspace. Another agent does not automatically receive those files. Transfer small build outputs with stash/unstash when needed."
      ]
    },
    {
      "short": "Plugins extend the server",
      "tag": "concept",
      "title": "Plugins extend the server",
      "show": [
        "n0",
        "n1",
        "n2",
        "n3",
        "n4",
        "n5"
      ],
      "focus": [
        "n5",
        "n1"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Pipeline and source-control capabilities depend on installed plugins. Review dependencies and security notices before adding one. A Jenkinsfile is not a plugin installer."
      ]
    },
    {
      "short": "Keep builds off the controller",
      "tag": "concept",
      "title": "Keep builds off the controller",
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
        "n3"
      ],
      "flows": [
        {
          "edge": "e0",
          "kind": "request"
        },
        {
          "edge": "e4",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Set built-in node executors to zero and schedule builds on separate agents. Separate trusted deployment agents from agents that run untrusted pull requests."
      ]
    },
    {
      "short": "Trace a queued build",
      "tag": "recap",
      "title": "Trace a queued build",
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
        "n3",
        "n4"
      ],
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "For a stuck run, check its trigger, queue reason, requested label, agent connection and tools. Try the Jenkins agent exercise in Practice.",
        "Read the <a href=\"https://www.jenkins.io/doc/book/using/using-agents/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-agent\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "The controller schedules; isolated agents execute the work."
    }
  ]
});
