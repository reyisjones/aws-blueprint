/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "eks-gitops",
  "title": "Containers on EKS: Helm, Kustomize & GitOps with Argo CD",
  "subtitle": "EKS runs Kubernetes workloads. This lesson is an overview, not a free cluster lab. You can complete the course without provisioning EKS.",
  "minutes": 6,
  "level": "Advanced",
  "learn": [
    {
      "text": "Build and publish an image",
      "step": 2
    },
    {
      "text": "Kustomize applies overlays",
      "step": 4
    },
    {
      "text": "Separate infrastructure from apps",
      "step": 6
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
        "label": "Image",
        "icon": "building",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 365,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Registry",
        "icon": "layers",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 660,
        "y": 135,
        "w": 230,
        "h": 76,
        "label": "Git config",
        "icon": "card",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 70,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Helm / Kustomize",
        "icon": "globe",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 365,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "Argo CD",
        "icon": "storage",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 660,
        "y": 360,
        "w": 230,
        "h": 76,
        "label": "EKS",
        "icon": "eks",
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
        "to": "n3",
        "from": "n2"
      },
      {
        "id": "e2",
        "to": "n4",
        "from": "n3"
      },
      {
        "id": "e3",
        "to": "n5",
        "from": "n4"
      },
      {
        "id": "e4",
        "to": "n5",
        "from": "n1"
      }
    ]
  },
  "steps": [
    {
      "short": "This is an advanced path",
      "tag": "problem",
      "title": "This is an advanced path",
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
        "EKS runs Kubernetes workloads. This lesson is an overview, not a free cluster lab. You can complete the course without provisioning EKS."
      ]
    },
    {
      "short": "Build and publish an image",
      "tag": "concept",
      "title": "Build and publish an image",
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
      "flows": [],
      "status": {},
      "body": [
        "CI builds the container image and publishes it to a registry. Prefer an immutable image reference when promoting the same release."
      ]
    },
    {
      "short": "Helm renders packaged templates",
      "tag": "concept",
      "title": "Helm renders packaged templates",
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
      "flows": [],
      "status": {},
      "body": [
        "A Helm chart packages Kubernetes manifests and values. Inspect rendered manifests before applying them to a cluster."
      ]
    },
    {
      "short": "Kustomize applies overlays",
      "tag": "code",
      "title": "Kustomize applies overlays",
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
      "status": {},
      "body": [
        "Kustomize composes resources and patches without a chart template language. Use environment overlays to make deliberate differences visible."
      ],
      "code": {
        "lang": "bash",
        "title": "Render a local overlay",
        "text": "kubectl kustomize overlays/dev"
      }
    },
    {
      "short": "Argo CD reconciles desired state",
      "tag": "concept",
      "title": "Argo CD reconciles desired state",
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
      "flows": [],
      "status": {},
      "body": [
        "Argo CD compares Git configuration with cluster state and can synchronize them. Decide how approvals, pruning and drift correction should work."
      ]
    },
    {
      "short": "Separate infrastructure from apps",
      "tag": "recap",
      "title": "Separate infrastructure from apps",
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
        "Cluster provisioning and application reconciliation are different lifecycles. Plan access, upgrades, networking and costs before running a cloud cluster.",
        "Read the <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "Provisioning the cluster and reconciling applications are different lifecycles."
    }
  ]
});
