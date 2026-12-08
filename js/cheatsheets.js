/* Cheatsheets: short, printable reference pages for the things the lessons teach. */
window.AWSL = window.AWSL || {};

AWSL.cheatsheets = [
  {
    "id": "yaml",
    "title": "YAML essentials",
    "icon": "sheet",
    "intro": "Indent with spaces. Maps, lists and literal blocks are enough to read the examples.",
    "blocks": [
      {
        "code": {
          "lang": "yaml",
          "title": "Maps, lists, scripts",
          "text": "name: blueprint\npermissions:\n  contents: read\nsteps:\n  - name: Validate\n    run: |\n      node tools/check_es.js\n      node tools/build_site.js"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "key: value",
              "A mapping entry; leave a space after the colon."
            ],
            [
              "- item",
              "A sequence entry."
            ],
            [
              "|",
              "Preserve newlines in a script."
            ],
            [
              "\"0.2\"",
              "Quotes preserve a string."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "cloudformation",
    "title": "CloudFormation",
    "icon": "sheet",
    "intro": "Read the full private-site example in samples/infra/site.yaml. This is a short structural fragment.",
    "blocks": [
      {
        "code": {
          "lang": "yaml",
          "title": "Template structure",
          "text": "AWSTemplateFormatVersion: '2010-09-09'\nResources:\n  SiteBucket:\n    Type: AWS::S3::Bucket\nOutputs:\n  BucketName:\n    Value: !Ref SiteBucket"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Ref",
              "Returns a parameter value or a type-specific resource identifier."
            ],
            [
              "GetAtt",
              "Reads a documented resource attribute."
            ],
            [
              "DependsOn",
              "Adds explicit ordering when references do not express it."
            ],
            [
              "Outputs",
              "Non-secret values for tools and other stacks."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "aws-cli",
    "title": "AWS CLI",
    "icon": "sheet",
    "intro": "These inspection commands do not deploy a workload. Confirm account and region before any write.",
    "blocks": [
      {
        "code": {
          "lang": "bash",
          "title": "Inspect identity and stack",
          "text": "aws sts get-caller-identity\naws configure get region\naws cloudformation describe-stacks --stack-name blueprint-dev\naws cloudformation describe-stack-events --stack-name blueprint-dev"
        }
      }
    ]
  },
  {
    "id": "change-sets",
    "title": "Change-set symbols",
    "icon": "sheet",
    "intro": "Our visual symbols summarize a review; read AWS action and Replacement fields for the actual semantics.",
    "blocks": [
      {
        "code": {
          "lang": "bash",
          "title": "Read a saved preview",
          "text": "aws cloudformation describe-change-set --change-set-name \"$CHANGE_SET_ARN\""
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "+ Add",
              "Proposed new resource."
            ],
            [
              "~ Modify",
              "Properties change; inspect Replacement."
            ],
            [
              "− Remove",
              "Resource leaves stack management according to deletion policy."
            ],
            [
              "⇄ Replace",
              "Teaching marker for Replacement=True/Conditional, not a separate AWS Action."
            ],
            [
              "No change",
              "No infrastructure update; site files may still change."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "terraform",
    "title": "Terraform & OpenTofu commands",
    "icon": "sheet",
    "intro": "Run inside samples/infra/terraform. Choose one tool and state owner. Review apply and destroy; both affect real resources.",
    "blocks": [
      {
        "code": {
          "lang": "bash",
          "title": "OpenTofu lifecycle (Terraform has matching command names)",
          "text": "tofu init\ntofu fmt -check\ntofu validate\ntofu plan -out=site.tfplan\ntofu apply site.tfplan\n# Cleanup only after reviewing the target:\ntofu plan -destroy -out=destroy.tfplan\ntofu apply destroy.tfplan"
        }
      }
    ]
  },
  {
    "id": "cdk",
    "title": "AWS CDK commands",
    "icon": "sheet",
    "intro": "The optional TypeScript sample has its own dependencies. Reading the website does not require them. Review bootstrap and deployment permissions separately.",
    "blocks": [
      {
        "code": {
          "lang": "bash",
          "title": "Optional CDK sample",
          "text": "cd samples/infra/cdk\nnpm ci\nnpm run synth\nnpm run diff\n# After account/region and permissions review:\nnpm run deploy\n# Cleanup after emptying the sample bucket:\nnpm run destroy"
        }
      }
    ]
  },
  {
    "id": "iam",
    "title": "IAM policy anatomy",
    "icon": "sheet",
    "intro": "This permission statement is not a role trust policy. Replace the example bucket only in an authorized account.",
    "blocks": [
      {
        "code": {
          "lang": "json",
          "title": "Identity permission policy",
          "text": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": \"s3:GetObject\",\n    \"Resource\": \"arn:aws:s3:::EXAMPLE-BUCKET/*\"\n  }]\n}"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Effect",
              "Allow or Deny; explicit deny takes priority."
            ],
            [
              "Action",
              "The API permission being evaluated."
            ],
            [
              "Resource",
              "The supported resource ARN scope."
            ],
            [
              "Condition",
              "Additional restrictions such as OIDC subject or service context."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "oidc",
    "title": "OIDC sign-in",
    "icon": "sheet",
    "intro": "Register the IAM provider and restrict trust to your repository environment. The exact setup is in docs/aws-setup.md. Never store access keys.",
    "blocks": [
      {
        "code": {
          "lang": "yaml",
          "title": "Job fragment; full workflow in the repository",
          "text": "permissions:\n  contents: read\n  id-token: write\nsteps:\n  - uses: aws-actions/configure-aws-credentials@dc15517bef6b1d2dbba9c6871a971c61ecfbc08e\n    with:\n      role-to-assume: ${{ vars.AWS_DEPLOY_ROLE_ARN }}\n      aws-region: ${{ vars.AWS_REGION }}"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Issuer",
              "https://token.actions.githubusercontent.com"
            ],
            [
              "Audience",
              "sts.amazonaws.com for this commercial AWS setup."
            ],
            [
              "Subject",
              "repo:OWNER/aws-blueprint:environment:production"
            ],
            [
              "Reviewers",
              "Configured on the GitHub environment, not by OIDC."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "debug",
    "title": "Debugging",
    "icon": "sheet",
    "intro": "Start at the first failing job. Confirm commit, target and time. Debug logs can contain sensitive data; redact excerpts before sharing.",
    "blocks": [
      {
        "code": {
          "lang": "bash",
          "title": "Read stack, build and audit evidence",
          "text": "aws cloudformation describe-stack-events --stack-name blueprint-dev\naws logs tail \"$LOG_GROUP\" --since 10m\naws cloudtrail lookup-events --max-results 10"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "AccessDenied",
              "Check active role, action and resource scope."
            ],
            [
              "OIDC failure",
              "Compare issuer, audience and subject to trust conditions."
            ],
            [
              "CREATE_FAILED",
              "Read the resource status reason in stack events."
            ],
            [
              "Skipped jobs",
              "Inspect the failed prerequisite rather than the skip alone."
            ]
          ]
        }
      }
    ]
  },
  {
    "id": "jenkins",
    "title": "Jenkins Declarative Pipeline",
    "icon": "sheet",
    "intro": "A complete build-only Jenkinsfile. Configure a separate linux-node agent with Git, Node 24 and Python 3. Jenkins is optional; the browser course needs no server.",
    "blocks": [
      {
        "code": {
          "lang": "groovy",
          "title": "Build, check and archive; no AWS deployment",
          "text": "// Pipeline from SCM. Agent prerequisites: Git, Node 24, Python 3, POSIX shell.\n// Configure a separate agent labelled linux-node; keep controller executors at zero.\n// This example builds and archives the course. It does not deploy to AWS.\npipeline {\n  agent { label 'linux-node' }\n  options {\n    skipDefaultCheckout()\n    disableConcurrentBuilds()\n    timeout(time: 15, unit: 'MINUTES')\n    buildDiscarder(logRotator(numToKeepStr: '10', artifactNumToKeepStr: '3'))\n  }\n  stages {\n    stage('Checkout') {\n      steps { checkout scm }\n    }\n    stage('Build') {\n      steps { sh 'node tools/build_site.js' }\n    }\n    stage('Checks') {\n      parallel {\n        stage('Content') {\n          steps {\n            sh 'node tools/check_content.js'\n            sh 'node tools/check_es.js'\n          }\n        }\n        stage('Pipelines and security') {\n          steps {\n            sh 'node tools/check_pipelines.js'\n            sh 'node tools/check_contrast.js'\n            sh 'node tools/check_security.js'\n            sh 'python3 tools/check_deploy.py'\n          }\n        }\n      }\n    }\n    stage('Archive') {\n      steps { archiveArtifacts artifacts: '_site/**', fingerprint: true }\n    }\n  }\n  post {\n    always { deleteDir() }\n  }\n}\n"
        }
      },
      {
        "table": {
          "cols": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "agent",
              "Selects where steps execute; keep builds off the controller."
            ],
            [
              "stages / steps",
              "Named work groups and their commands."
            ],
            [
              "parallel",
              "Independent checks overlap; the next stage waits for the group."
            ],
            [
              "input / when",
              "Approval and routing; configure permissions separately."
            ],
            [
              "archiveArtifacts",
              "Retains the built output for inspection."
            ],
            [
              "post always",
              "Completion handling after success, failure or abort."
            ],
            [
              "AWS identity",
              "Use a trusted workload role; GitHub OIDC settings do not transfer automatically."
            ]
          ]
        }
      }
    ]
  }
];

AWSL.renderCheatsheets = function (view, ui, id) {
  var I = AWSL.icon, esc = ui.esc, T = AWSL.T;

    if (!AWSL.cheatsheets.length) {
      view.innerHTML = '<section class="home"><header class="titleblock"><h1>' + T("Cheatsheets") + '</h1><p class="lead">' + T("AWS reference sheets arrive in Phase 4.") + '</p><a class="btn" href="#/">' + T("Back to course") + '</a></header></section>';
      return { destroy: function () {}, title: T("Cheatsheets") };
    }
  var sheet = AWSL.localSheet(AWSL.cheatsheets.find(function (c) { return c.id === id; }) || AWSL.cheatsheets[0]);
  var codes = [];
  function block(b) {
    var h = b.h ? "<h3>" + esc(b.h) + "</h3>" : "";
    if (b.code) {
      codes.push(b.code.text);
      return '<div class="code cs-code' + (b.half ? " cs-half" : "") + '"><div class="code-title row"><span>' + esc(b.code.title) + '</span><button class="btn small cs-copy" data-i="' + (codes.length - 1) +
        '" aria-label="' + esc(T("Copy: {name}", { name: b.code.title })) + '">' + T("Copy") + "</button></div><pre>" + ui.highlight(b.code.text, b.code.lang) + "</pre></div>";
    }
    if (b.table) {
      return '<section class="cs-sec' + (b.table.wide ? " cs-wide" : "") + '">' + h + '<div class="cs-scroll"><table class="cs-table"><thead><tr>' +
        b.table.cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
        b.table.rows.map(function (r) { return "<tr>" + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + c + "</th>" : "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table></div></section>";
    }
    if (b.list) return '<section class="cs-sec">' + h + '<ol class="cs-list">' + b.list.map(function (l) { return "<li>" + l + "</li>"; }).join("") + "</ol></section>";
    if (b.p) return '<p class="cs-p">' + b.p + "</p>";
    return "";
  }
  var body = sheet.blocks.map(block).join("");
  view.innerHTML =
    '<div class="cs">' +
    '<header class="pg-head cs-head"><div><h1>' + T("Cheatsheets") + '</h1><p class="lead">' + T("Short reference pages for what the lessons teach. Print one, or keep it open next to your pipeline.") + "</p></div>" +
    '<button class="btn" id="csPrint">' + I("doc", 16) + " " + T("Print this sheet") + "</button></header>" +
    '<div class="cs-grid"><nav class="cs-nav" aria-label="' + T("Cheatsheets") + '"><ol>' +
    AWSL.cheatsheets.map(AWSL.localSheet).map(function (c, i) {
      return '<li><a href="#/cheatsheets/' + c.id + '"' + (c.id === sheet.id ? ' aria-current="page"' : "") + '><span class="num">' + (i + 1) + "</span>" + I(c.icon, 16) + "<span>" + esc(c.title) + "</span></a></li>";
    }).join("") + "</ol></nav>" +
    '<article class="cs-sheet titleblock" aria-labelledby="csTitle"><header class="cs-sheet-head"><h2 id="csTitle">' + esc(sheet.title) + '</h2><p>' + sheet.intro + "</p></header>" +
    '<div class="cs-body">' + body + "</div></article></div></div>";

  document.getElementById("csPrint").onclick = function () { window.print(); };
  view.querySelectorAll(".cs-copy").forEach(function (btn) {
    btn.onclick = function () {
      var text = codes[+btn.dataset.i];
      var done = function () { btn.textContent = T("Copied"); setTimeout(function () { btn.textContent = T("Copy"); }, 1600); };
      var no = function () { ui.toast(T("Copying isn't allowed here. Select the code and copy it instead.")); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, no); else no();
    };
  });
  window.scrollTo(0, 0);
  return { destroy: function () {}, title: sheet.title };
};
