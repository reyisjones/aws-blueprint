/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jenkins-operations",
  "title": "Operating Jenkins & an Optional Local Lab",
  "subtitle": "Operating Jenkins includes access management, capacity, upgrades and recovery. The static course cannot host a Jenkins controller on GitHub Pages.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "Keep the controller isolated",
      "step": 2
    },
    {
      "text": "Back up configuration and keys",
      "step": 4
    },
    {
      "text": "Stop and preserve the lab",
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
        "label": "Controller",
        "icon": "server",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Agents",
        "icon": "server",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Updates",
        "icon": "layers",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Backup",
        "icon": "storage",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Restore test",
        "icon": "check",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Local lab",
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
        "to": "n0",
        "from": "n2"
      },
      {
        "id": "e2",
        "to": "n3",
        "from": "n0"
      },
      {
        "id": "e3",
        "to": "n4",
        "from": "n3"
      },
      {
        "id": "e4",
        "to": "n0",
        "from": "n5"
      }
    ]
  },
  "steps": [
    {
      "short": "Own the maintenance work",
      "tag": "problem",
      "title": "Own the maintenance work",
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
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        },
        {
          "edge": "e4",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Operating Jenkins includes access management, capacity, upgrades and recovery. The static course cannot host a Jenkins controller on GitHub Pages."
      ]
    },
    {
      "short": "Keep the controller isolated",
      "tag": "concept",
      "title": "Keep the controller isolated",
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
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        },
        {
          "edge": "e4",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Use authentication and least-privilege access. Keep the built-in executor count at zero and run work on agents. Avoid mounting a host Docker socket into a learning controller."
      ]
    },
    {
      "short": "Review updates and plugins",
      "tag": "concept",
      "title": "Review updates and plugins",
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
        "n0"
      ],
      "flows": [],
      "status": {},
      "body": [
        "Track Jenkins LTS and plugin security notices. Test upgrades with compatible dependencies before changing the working controller. Keep a record of installed versions."
      ]
    },
    {
      "short": "Back up configuration and keys",
      "tag": "concept",
      "title": "Back up configuration and keys",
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
        "n3"
      ],
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        },
        {
          "edge": "e4",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Plan consistent JENKINS_HOME backups and protect the controller key separately. A container image does not contain your runtime jobs and settings. Restrict backup access."
      ]
    },
    {
      "short": "Prove restoration works",
      "tag": "concept",
      "title": "Prove restoration works",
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
        "Restore into an isolated test controller. Check configuration, plugins and credential decryption without allowing production webhooks or deployments. Record recovery steps."
      ]
    },
    {
      "short": "Start the Docker lab",
      "tag": "code",
      "title": "Start the Docker lab",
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
        "Optional: install Docker and run these commands from a local checkout of the repository. Compose creates an authenticated localhost controller and a separate build agent. Downloads need internet, disk and memory. Credentials stay in ignored .jenkins-lab/."
      ],
      "code": {
        "lang": "bash",
        "title": "Optional local controller",
        "text": "python3 samples/jenkins/local/lab.py prepare\ndocker compose -f samples/jenkins/local/compose.yaml build\ndocker compose -f samples/jenkins/local/compose.yaml up -d controller\npython3 samples/jenkins/local/lab.py bootstrap\ndocker compose -f samples/jenkins/local/compose.yaml up -d agent\npython3 samples/jenkins/local/lab.py test"
      }
    },
    {
      "short": "Run and inspect a local build",
      "tag": "concept",
      "title": "Run and inspect a local build",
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
        "Open localhost:8081 and sign in as blueprint-admin using the local password file described in the lab guide. The aws-blueprint-course job is created automatically from SCM. The test helper checks stages, archives and workspace cleanup; the validation report records the successful reference run."
      ]
    },
    {
      "short": "Stop and preserve the lab",
      "tag": "recap",
      "title": "Stop and preserve the lab",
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
        "Stop both containers with Compose when finished. Named volumes retain jobs and archives. Start them again to resume; do not remove volumes unless you intend to discard the lab. Practice needs no lab server.",
        "Read the <a href=\"https://www.jenkins.io/doc/book/system-administration/backing-up/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-agent\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "A maintained controller needs isolated agents and tested recovery.",
      "code": {
        "lang": "bash",
        "title": "Stop the optional lab",
        "text": "docker compose -f samples/jenkins/local/compose.yaml stop\n# Resume the same lab:\ndocker compose -f samples/jenkins/local/compose.yaml start"
      }
    }
  ]
});
