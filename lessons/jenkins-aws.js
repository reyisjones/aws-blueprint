/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "jenkins-aws",
  "title": "Jenkins with AWS: Roles & Publishing",
  "subtitle": "Use a dedicated trusted agent for AWS writes. An untrusted build that can run arbitrary commands on that agent can also use its cloud permissions.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "Give the agent temporary identity",
      "step": 2
    },
    {
      "text": "Verify identity before writing",
      "step": 4
    },
    {
      "text": "Choose a destination deliberately",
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
        "label": "Trusted agent",
        "icon": "server",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "IAM role",
        "icon": "iam",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "STS session",
        "icon": "key",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Built artifact",
        "icon": "sheet",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Private S3",
        "icon": "s3",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "CloudFront",
        "icon": "cloudfront",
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
        "to": "n4",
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
      "short": "Identify the workload boundary",
      "tag": "problem",
      "title": "Identify the workload boundary",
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
      "status": {},
      "body": [
        "Use a dedicated trusted agent for AWS writes. An untrusted build that can run arbitrary commands on that agent can also use its cloud permissions."
      ]
    },
    {
      "short": "Give the agent temporary identity",
      "tag": "concept",
      "title": "Give the agent temporary identity",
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
      "status": {},
      "body": [
        "An EC2 agent can use an instance profile. For a separate deployment role, configure AWS CLI role_arn with credential_source = Ec2InstanceMetadata and authorize sts:AssumeRole in the source policy and destination trust."
      ]
    },
    {
      "short": "Do not copy GitHub OIDC settings",
      "tag": "concept",
      "title": "Do not copy GitHub OIDC settings",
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
        }
      ],
      "status": {},
      "body": [
        "Jenkins does not automatically receive GitHub Actions identity tokens. Any external federation needs its own issuer, token delivery and IAM trust. This example uses an EC2 role instead."
      ]
    },
    {
      "short": "Verify identity before writing",
      "tag": "code",
      "title": "Verify identity before writing",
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
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "On an agent with AWS CLI installed and its role configured, inspect the active account and ARN. Deployment automation should fail if the account differs from the intended target."
      ],
      "code": {
        "lang": "bash",
        "title": "Inspect agent identity",
        "text": "aws sts get-caller-identity --profile blueprint-deploy"
      }
    },
    {
      "short": "Limit permissions to the target",
      "tag": "concept",
      "title": "Limit permissions to the target",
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
        "n4",
        "n5"
      ],
      "flows": [
        {
          "edge": "e0",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Grant only the required bucket and distribution operations. Keep S3 public access blocked; CloudFront reads the private origin through its configured access policy. AWS charges can apply."
      ]
    },
    {
      "short": "Publish the reviewed output",
      "tag": "code",
      "title": "Publish the reviewed output",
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
      "status": {},
      "body": [
        "After checks and approval, upload the built _site directory to an existing authorized bucket. This command is a teaching fragment, not a complete production deployment. Do not sync the repository."
      ],
      "code": {
        "lang": "bash",
        "title": "Publishing command fragment",
        "text": "aws s3 sync _site/ \"s3://$SITE_BUCKET/\" --profile blueprint-deploy --region \"$AWS_REGION\""
      }
    },
    {
      "short": "Refresh and verify delivery",
      "tag": "code",
      "title": "Refresh and verify delivery",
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
          "edge": "e2",
          "kind": "request"
        },
        {
          "edge": "e3",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Invalidate changed CloudFront paths if needed, wait for completion and smoke-test HTTPS. The full AWS workflow in this repository also reviews infrastructure change sets."
      ],
      "code": {
        "lang": "bash",
        "title": "Delivery command fragment",
        "text": "aws cloudfront create-invalidation --distribution-id \"$DISTRIBUTION_ID\" --paths \"/*\" --profile blueprint-deploy"
      }
    },
    {
      "short": "Choose a destination deliberately",
      "tag": "recap",
      "title": "Choose a destination deliberately",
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
      "status": {},
      "body": [
        "The live course uses free GitHub Pages. Jenkins is an additional learning platform; reading these lessons does not provision AWS resources or change the live publishing workflow.",
        "Read the <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-role.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 8, 2026.",
        "Continue with <a href=\"#/practice/jenkins-identity\">Jenkins Practice</a>, the <a href=\"#/cheatsheets/jenkins\">cheatsheet</a> or the <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">optional local lab</a>."
      ],
      "key": "Use temporary workload identity on a trusted agent with scoped permissions."
    }
  ]
});
