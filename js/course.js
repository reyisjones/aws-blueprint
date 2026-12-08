/* Course map: every module and lesson in the plan.
   A lesson becomes clickable as soon as a file in /lessons registers it. */
window.AWSL = window.AWSL || {};

AWSL.modules = [
  {
    "id": "foundations",
    "n": "01",
    "title": "AWS Foundations",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "aws-hierarchy",
        "title": "Where Things Live in AWS"
      },
      {
        "id": "regions",
        "title": "Regions & Availability Zones"
      },
      {
        "id": "aws-api",
        "title": "How the AWS API and CloudFormation Work"
      }
    ]
  },
  {
    "id": "architecture",
    "n": "02",
    "title": "Architecture",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "read-diagram",
        "title": "Read an Architecture Diagram"
      },
      {
        "id": "static-website",
        "title": "Anatomy of a Static Website"
      },
      {
        "id": "iam",
        "title": "Identity: IAM Users, Roles & Policies"
      },
      {
        "id": "monitoring",
        "title": "Monitoring: CloudWatch & CloudTrail"
      }
    ]
  },
  {
    "id": "iac",
    "n": "03",
    "title": "Infrastructure as Code",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "why-iac",
        "title": "Why Infrastructure as Code"
      },
      {
        "id": "cloudformation-basics",
        "title": "CloudFormation Step by Step"
      },
      {
        "id": "cloudformation-dependencies",
        "title": "Dependencies & Outputs"
      },
      {
        "id": "change-sets",
        "title": "Preview Changes with Change Sets"
      },
      {
        "id": "cdk",
        "title": "AWS CDK: Code That Becomes CloudFormation"
      },
      {
        "id": "terraform",
        "title": "Terraform & OpenTofu: Plan, Apply, State"
      },
      {
        "id": "choosing-a-tool",
        "title": "Choosing a Tool"
      }
    ]
  },
  {
    "id": "pipelines",
    "n": "04",
    "title": "Pipelines",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "yaml-basics",
        "title": "YAML in 10 Minutes"
      },
      {
        "id": "pipeline-run",
        "title": "Watch a Pipeline Deploy"
      },
      {
        "id": "jobs-needs",
        "title": "Jobs, Needs & Stages"
      },
      {
        "id": "three-layers",
        "title": "The Three-Layer Pattern"
      },
      {
        "id": "oidc",
        "title": "Sign In to AWS with OIDC"
      }
    ]
  },
  {
    "id": "platforms",
    "n": "05",
    "title": "Any CI/CD Platform",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "github-actions",
        "title": "GitHub Actions"
      },
      {
        "id": "aws-codepipeline",
        "title": "AWS CodePipeline, CodeBuild & CodeDeploy"
      },
      {
        "id": "gitlab-ci",
        "title": "GitLab CI"
      },
      {
        "id": "three-dialects",
        "title": "One Pipeline, Three Dialects"
      }
    ]
  },
  {
    "id": "jenkins",
    "n": "06",
    "title": "Jenkins",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "jenkins-fundamentals",
        "title": "Jenkins: Controller, Agents & Triggers"
      },
      {
        "id": "jenkinsfile",
        "title": "Your First Jenkinsfile"
      },
      {
        "id": "jenkins-controls",
        "title": "Jenkins: Parallel Work, Gates & Cleanup"
      },
      {
        "id": "jenkins-aws",
        "title": "Jenkins with AWS: Roles & Publishing"
      },
      {
        "id": "jenkins-operations",
        "title": "Operating Jenkins & an Optional Local Lab"
      }
    ]
  },
  {
    "id": "debug",
    "n": "07",
    "title": "Visualize & Debug",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "three-pictures",
        "title": "Three Kinds of Pictures"
      },
      {
        "id": "read-graph",
        "title": "Read a Pipeline Graph"
      },
      {
        "id": "yaml-bugs",
        "title": "Common YAML Bugs"
      },
      {
        "id": "debug-logs",
        "title": "Read the Logs"
      }
    ]
  },
  {
    "id": "systems",
    "n": "08",
    "title": "Whole Systems",
    "color": "var(--accent)",
    "lessons": [
      {
        "id": "eks-gitops",
        "title": "Containers on EKS: Helm, Kustomize & GitOps with Argo CD"
      },
      {
        "id": "sam",
        "title": "Serverless with AWS SAM"
      },
      {
        "id": "environments",
        "title": "Dev, Test & Prod with Multiple Accounts"
      },
      {
        "id": "site-deployment",
        "title": "How This Site Is Deployed"
      }
    ]
  }
];

AWSL.lessons = {};
AWSL.registerLesson = function (lesson) { AWSL.lessons[lesson.id] = lesson; };

/* Flat list of lessons in course order, with module info attached. */
AWSL.flatLessons = function () {
  var out = [];
  AWSL.modules.forEach(function (m) {
    m.lessons.forEach(function (l, i) {
      out.push({ id: l.id, title: l.title, module: m, index: i,
                 ready: !!AWSL.lessons[l.id] });
    });
  });
  return out;
};
