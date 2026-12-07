/* English source. Generated from tools/lesson_content.py. */
AWSL.registerLesson({
  "id": "static-website",
  "title": "Anatomy of a Static Website",
  "subtitle": "A static site is HTML, CSS, JavaScript and assets. This course needs no application server. Our sample stores its published files in S3.",
  "minutes": 8,
  "level": "Beginner",
  "learn": [
    {
      "text": "The browser visits CloudFront",
      "step": 2
    },
    {
      "text": "A domain is optional",
      "step": 4
    },
    {
      "text": "Use the sample and clean up",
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
        "x": 35,
        "y": 240,
        "w": 230,
        "h": 76,
        "label": "Browser",
        "icon": "app",
        "tone": "gray"
      },
      {
        "id": "n1",
        "x": 35,
        "y": 65,
        "w": 230,
        "h": 76,
        "label": "Route 53",
        "icon": "dns",
        "tone": "teal"
      },
      {
        "id": "n2",
        "x": 365,
        "y": 240,
        "w": 230,
        "h": 76,
        "label": "CloudFront",
        "icon": "cloudfront",
        "tone": "blue"
      },
      {
        "id": "n3",
        "x": 690,
        "y": 415,
        "w": 230,
        "h": 76,
        "label": "OAC",
        "icon": "shield",
        "tone": "purple"
      },
      {
        "id": "n4",
        "x": 690,
        "y": 240,
        "w": 230,
        "h": 76,
        "label": "Private S3",
        "icon": "s3",
        "tone": "blue"
      },
      {
        "id": "n5",
        "x": 365,
        "y": 65,
        "w": 230,
        "h": 76,
        "label": "ACM",
        "icon": "key",
        "tone": "orange"
      }
    ],
    "edges": [
      {
        "id": "e0",
        "to": "n1",
        "from": "n0",
        "label": "DNS query"
      },
      {
        "id": "e1",
        "to": "n2",
        "from": "n0",
        "label": "HTTPS"
      },
      {
        "id": "e2",
        "to": "n4",
        "from": "n2",
        "label": "signed fetch"
      },
      {
        "id": "e3",
        "to": "n2",
        "from": "n3",
        "label": "signs requests"
      },
      {
        "id": "e4",
        "to": "n2",
        "from": "n5",
        "label": "certificate"
      }
    ]
  },
  "steps": [
    {
      "short": "Start with files",
      "tag": "problem",
      "title": "Start with files",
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
        "A static site is HTML, CSS, JavaScript and assets. This course needs no application server. Our sample stores its published files in S3."
      ]
    },
    {
      "short": "The browser visits CloudFront",
      "tag": "concept",
      "title": "The browser visits CloudFront",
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
        "n2",
        "n4"
      ],
      "flows": [
        {
          "edge": "e1",
          "kind": "request"
        },
        {
          "edge": "e2",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "CloudFront serves the public HTTPS address and caches files. On a cache miss it fetches from the S3 REST origin. Do not use an S3 website endpoint with OAC."
      ]
    },
    {
      "short": "Keep the bucket private",
      "tag": "concept",
      "title": "Keep the bucket private",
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
          "edge": "e2",
          "kind": "request"
        }
      ],
      "status": {},
      "body": [
        "Block public access to the bucket. Origin access control signs CloudFront requests. The bucket policy allows reads from this distribution, not from every visitor."
      ]
    },
    {
      "short": "A domain is optional",
      "tag": "concept",
      "title": "A domain is optional",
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
        "Start with the CloudFront hostname. For a custom name, attach a matching ACM certificate from us-east-1 and point DNS to the distribution. Route 53 can manage that DNS."
      ]
    },
    {
      "short": "Set security response headers",
      "tag": "concept",
      "title": "Set security response headers",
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
        "A response headers policy adds CSP and other browser protections at CloudFront. The local HTML also carries a meta CSP for disk-open use."
      ]
    },
    {
      "short": "Publish only the built site",
      "tag": "code",
      "title": "Publish only the built site",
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
        "The build allowlist produces _site/. Sync that output, then invalidate changed cached content. Never sync the repository, state files or credentials."
      ],
      "code": {
        "lang": "bash",
        "title": "Local publishing build",
        "text": "node tools/build_site.js"
      }
    },
    {
      "short": "Debug the request path",
      "tag": "concept",
      "title": "Debug the request path",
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
          "edge": "e2",
          "kind": "error"
        }
      ],
      "status": {},
      "body": [
        "For a 403, inspect the origin, bucket policy and distribution ARN. For stale content, compare the uploaded file and cache. Check the first failing hop."
      ]
    },
    {
      "short": "Use the sample and clean up",
      "tag": "recap",
      "title": "Use the sample and clean up",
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
        "The three IaC samples describe this same architecture. Read their cost notes before deploying. Use the teardown instructions when finished.",
        "Read the <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html\" target=\"_blank\" rel=\"noopener noreferrer\">official reference</a>. Verified December 7, 2026."
      ],
      "key": "The site is public through CloudFront while its S3 origin stays private."
    }
  ]
});
