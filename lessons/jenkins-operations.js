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
      "text": "Stop and clean up deliberately",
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
      "short": "Start a local controller",
      "tag": "code",
      "title": "Start a local controller",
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
        "Optional: install Docker first. This binds Jenkins to localhost and preserves settings in a named volume. The image download needs internet and consumes local disk and memory. Complete the setup wizard and add a separate agent."
      ],
      "code": {
        "lang": "bash",
        "title": "Optional local controller",
        "text": "docker volume create aws-blueprint-jenkins\ndocker run -d --name aws-blueprint-jenkins \\\n  -p 127.0.0.1:8081:8080 \\\n  -v aws-blueprint-jenkins:/var/jenkins_home \\\n  jenkins/jenkins:lts-jdk21"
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
        "Open localhost:8081, follow the repository lab guide at samples/jenkins/README.md, connect a linux-node agent and create a Pipeline from SCM job. Inspect stages, console output and archived _site files."
      ]
    },
    {
      "short": "Stop and clean up deliberately",
      "tag": "recap",
      "title": "Stop and clean up deliberately",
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
        "Stop and remove the named container when finished. The volume retains settings; delete it only if you intend to discard the lab. No lab server is needed to use Practice.",
        "Read the <a href=\"https://www.jenkins.io/doc/book/system-administration/backing-up/\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-agent\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "A maintained controller needs isolated agents and tested recovery.",
      "code": {
        "lang": "bash",
        "title": "Stop the optional lab",
        "text": "docker stop aws-blueprint-jenkins\ndocker rm aws-blueprint-jenkins\n# Optional: permanently discard the lab settings\n# docker volume rm aws-blueprint-jenkins"
      }
    }
  ]
});
