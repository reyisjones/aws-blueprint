/* AWS Practice: four GitHub, three CodePipeline, three GitLab graph exercises. */
window.AWSL=window.AWSL||{};
AWSL.practice = [
  {
    "id": "gh-wait",
    "platform": "github",
    "level": "Beginner",
    "title": "Make deploy wait",
    "task": "<code>deploy</code> starts at the same moment as <code>build</code>, so it can ship code that was never tested. Make it wait for <code>test</code>.",
    "goals": [
      {
        "t": "after",
        "a": "deploy",
        "b": "test",
        "label": "<code>deploy</code> runs after <code>test</code>"
      },
      {
        "t": "after",
        "a": "test",
        "b": "build",
        "label": "<code>test</code> still runs after <code>build</code>"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ],
    "hint": "Add <code>needs: test</code> to the <code>deploy</code> job, at the same indent as <code>runs-on</code>.",
    "start": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"deploy\"\n",
    "solution": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n"
  },
  {
    "id": "gh-name",
    "platform": "github",
    "level": "Beginner",
    "title": "Use the job id",
    "task": "The graph shows a red ghost job. <code>test</code> points at the job's display name instead of its id, so GitHub can't find it.",
    "goals": [
      {
        "t": "noErrors",
        "label": "No errors"
      },
      {
        "t": "after",
        "a": "test",
        "b": "build",
        "label": "<code>test</code> runs after <code>build</code>"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "test",
        "label": "<code>deploy</code> runs after <code>test</code>"
      }
    ],
    "hint": "<code>needs</code> takes the key under <code>jobs:</code> (here <code>build</code>), not the <code>name:</code> shown in the GitHub UI.",
    "start": "name: ci\non: [push]\n\njobs:\n  build:\n    name: Build app\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: Build app\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n",
    "solution": "name: ci\non: [push]\n\njobs:\n  build:\n    name: Build app\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n"
  },
  {
    "id": "gh-cycle",
    "platform": "github",
    "level": "Beginner",
    "title": "Break the cycle",
    "task": "Someone added a <code>needs</code> to <code>build</code>. Now three jobs wait for each other and the run never starts. Remove the loop.",
    "goals": [
      {
        "t": "noErrors",
        "label": "No cycle and no errors"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "build",
        "label": "<code>deploy</code> still runs after <code>build</code>"
      },
      {
        "t": "jobs",
        "n": 3,
        "label": "Keep all 3 jobs"
      }
    ],
    "hint": "The first job of a pipeline should have no <code>needs</code>. Delete the line under <code>build</code> that points at <code>deploy</code>.",
    "start": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    needs: deploy\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n",
    "solution": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n"
  },
  {
    "id": "gh-parallel",
    "platform": "github",
    "level": "Intermediate",
    "title": "Run checks in parallel",
    "task": "<code>lint</code> and <code>test</code> don't depend on each other, but they run one after the other. Make both start right after <code>build</code>, and make <code>deploy</code> wait for both.",
    "goals": [
      {
        "t": "parallel",
        "a": "lint",
        "b": "test",
        "label": "<code>lint</code> and <code>test</code> run in parallel"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "lint",
        "label": "<code>deploy</code> waits for <code>lint</code>"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "test",
        "label": "<code>deploy</code> waits for <code>test</code>"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ],
    "hint": "Both checks need only <code>build</code>. <code>needs</code> can be a list: <code>needs: [lint, test]</code>.",
    "start": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  lint:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"lint\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: lint\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: test\n    steps:\n      - run: echo \"deploy\"\n",
    "solution": "name: ci\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"build\"\n\n  lint:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"lint\"\n\n  test:\n    runs-on: ubuntu-latest\n    needs: build\n    steps:\n      - run: echo \"test\"\n\n  deploy:\n    runs-on: ubuntu-latest\n    needs: [lint, test]\n    steps:\n      - run: echo \"deploy\"\n"
  },
  {
    "id": "cp-order",
    "title": "Place execution after approval",
    "task": "Execution shares the approval group. Move Execute to a later runOrder.",
    "platform": "codepipeline",
    "level": "Intermediate",
    "hint": "Review actionTypeId.category, provider and runOrder. A higher order waits for every action in the earlier group.",
    "start": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Validate\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Approve\",\n            \"actionTypeId\": {\n              \"category\": \"Approval\",\n              \"owner\": \"AWS\",\n              \"provider\": \"Manual\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "solution": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Validate\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Approve\",\n            \"actionTypeId\": {\n              \"category\": \"Approval\",\n              \"owner\": \"AWS\",\n              \"provider\": \"Manual\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 3\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "goals": [
      {
        "t": "after",
        "a": "Release/Execute",
        "b": "Release/Approve",
        "label": "Execute waits for Approve"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ]
  },
  {
    "id": "cp-parallel",
    "title": "Run both checks together",
    "task": "Lint and Test are independent. Put them in the same action group, before execution.",
    "platform": "codepipeline",
    "level": "Intermediate",
    "hint": "Review actionTypeId.category, provider and runOrder. A higher order waits for every action in the earlier group.",
    "start": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Lint\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Test\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 3\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "solution": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Lint\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Test\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "goals": [
      {
        "t": "parallel",
        "a": "Release/Lint",
        "b": "Release/Test",
        "label": "Lint and Test can overlap"
      },
      {
        "t": "after",
        "a": "Release/Execute",
        "b": "Release/Lint",
        "label": "Execute waits for Lint"
      },
      {
        "t": "after",
        "a": "Release/Execute",
        "b": "Release/Test",
        "label": "Execute waits for Test"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ]
  },
  {
    "id": "cp-gate",
    "title": "Make the approval manual",
    "task": "Approve was accidentally configured as a build action. Restore a Manual Approval action.",
    "platform": "codepipeline",
    "level": "Intermediate",
    "hint": "Review actionTypeId.category, provider and runOrder. A higher order waits for every action in the earlier group.",
    "start": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Validate\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Approve\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 3\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "solution": "{\n  \"pipeline\": {\n    \"name\": \"learning\",\n    \"stages\": [\n      {\n        \"name\": \"Source\",\n        \"actions\": [\n          {\n            \"name\": \"Fetch\",\n            \"actionTypeId\": {\n              \"category\": \"Source\",\n              \"owner\": \"AWS\",\n              \"provider\": \"S3\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          }\n        ]\n      },\n      {\n        \"name\": \"Release\",\n        \"actions\": [\n          {\n            \"name\": \"Validate\",\n            \"actionTypeId\": {\n              \"category\": \"Build\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CodeBuild\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 1\n          },\n          {\n            \"name\": \"Approve\",\n            \"actionTypeId\": {\n              \"category\": \"Approval\",\n              \"owner\": \"AWS\",\n              \"provider\": \"Manual\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 2\n          },\n          {\n            \"name\": \"Execute\",\n            \"actionTypeId\": {\n              \"category\": \"Deploy\",\n              \"owner\": \"AWS\",\n              \"provider\": \"CloudFormation\",\n              \"version\": \"1\"\n            },\n            \"runOrder\": 3\n          }\n        ]\n      }\n    ]\n  }\n}\n",
    "goals": [
      {
        "t": "gate",
        "a": "Release/Approve",
        "label": "Approve is an approval gate"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ]
  },
  {
    "id": "gl-stage",
    "platform": "gitlab",
    "level": "Beginner",
    "title": "Declare the missing stage",
    "task": "GitLab rejects this file: the <code>smoke</code> job uses a stage that isn't in the <code>stages:</code> list.",
    "goals": [
      {
        "t": "clean",
        "label": "No errors or warnings"
      },
      {
        "t": "after",
        "a": "smoke",
        "b": "deploy",
        "label": "<code>smoke</code> runs after <code>deploy</code>"
      }
    ],
    "hint": "Add <code>verify</code> to the end of the <code>stages:</code> list. The order of that list is the order the stages run in.",
    "start": "stages:\n  - build\n  - deploy\n\nbuild:\n  stage: build\n  script:\n    - echo \"build\"\n\ndeploy:\n  stage: deploy\n  script:\n    - echo \"deploy\"\n\nsmoke:\n  stage: verify\n  script:\n    - curl -f https://example.com/health\n",
    "solution": "stages:\n  - build\n  - deploy\n  - verify\n\nbuild:\n  stage: build\n  script:\n    - echo \"build\"\n\ndeploy:\n  stage: deploy\n  script:\n    - echo \"deploy\"\n\nsmoke:\n  stage: verify\n  script:\n    - curl -f https://example.com/health\n"
  },
  {
    "id": "gl-needs",
    "platform": "gitlab",
    "level": "Advanced",
    "title": "Start tests early with needs",
    "task": "By default a GitLab job waits for <i>every</i> job in the stage before it, so <code>test-api</code> waits for the slow <code>build-web</code>. Let each test start as soon as its own build is done.",
    "goals": [
      {
        "t": "only",
        "a": "test-api",
        "b": [
          "build-api"
        ],
        "label": "<code>test-api</code> waits only for <code>build-api</code>"
      },
      {
        "t": "only",
        "a": "test-web",
        "b": [
          "build-web"
        ],
        "label": "<code>test-web</code> waits only for <code>build-web</code>"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "test-api",
        "label": "<code>deploy</code> still waits for both tests"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ],
    "hint": "Add <code>needs: [build-api]</code> to <code>test-api</code> and <code>needs: [build-web]</code> to <code>test-web</code>. Leave <code>deploy</code> alone: without <code>needs</code> it waits for the whole test stage.",
    "start": "stages:\n  - build\n  - test\n  - deploy\n\nbuild-api:\n  stage: build\n  script:\n    - echo \"build api\"\n\nbuild-web:\n  stage: build\n  script:\n    - echo \"build web (slow)\"\n\ntest-api:\n  stage: test\n  script:\n    - echo \"test api\"\n\ntest-web:\n  stage: test\n  script:\n    - echo \"test web\"\n\ndeploy:\n  stage: deploy\n  script:\n    - echo \"deploy\"\n",
    "solution": "stages:\n  - build\n  - test\n  - deploy\n\nbuild-api:\n  stage: build\n  script:\n    - echo \"build api\"\n\nbuild-web:\n  stage: build\n  script:\n    - echo \"build web (slow)\"\n\ntest-api:\n  stage: test\n  needs: [build-api]\n  script:\n    - echo \"test api\"\n\ntest-web:\n  stage: test\n  needs: [build-web]\n  script:\n    - echo \"test web\"\n\ndeploy:\n  stage: deploy\n  script:\n    - echo \"deploy\"\n"
  },
  {
    "id": "gl-gate",
    "title": "Block release for approval",
    "platform": "gitlab",
    "level": "Intermediate",
    "task": "Add a blocking manual job before releasing the site.",
    "hint": "Add when: manual and allow_failure: false to deploy.",
    "start": "stages: [test, release]\ntest:\n  stage: test\n  script: echo test\ndeploy:\n  stage: release\n  script: echo release\n",
    "solution": "stages: [test, release]\ntest:\n  stage: test\n  script: echo test\ndeploy:\n  stage: release\n  script: echo release\n  when: manual\n  allow_failure: false\n",
    "goals": [
      {
        "t": "gate",
        "a": "deploy",
        "label": "deploy is a manual gate"
      },
      {
        "t": "after",
        "a": "deploy",
        "b": "test",
        "label": "deploy waits for test"
      },
      {
        "t": "clean",
        "label": "No errors or warnings"
      }
    ]
  }
];

/* Evaluate one goal against a parsed graph. */
AWSL.checkGoal = function (g, goal) {
  var byId = {};
  g.jobs.forEach(function (j) { byId[j.id] = j; });
  function after(a, b) {          // does a (transitively) wait for b?
    var seen = {}, stack = [a];
    while (stack.length) {
      var j = byId[stack.pop()];
      if (!j) continue;
      for (var i = 0; i < j.needs.length; i++) {
        var n = j.needs[i];
        if (n === b) return true;
        if (!seen[n]) { seen[n] = true; stack.push(n); }
      }
    }
    return false;
  }
  var errs = g.issues.filter(function (i) { return i.level === "error"; }).length;
  var ok;
  switch (goal.t) {
    case "clean": ok = g.jobs.length > 0 && g.issues.length === 0; break;
    case "noErrors": ok = g.jobs.length > 0 && errs === 0; break;
    case "after": ok = !!byId[goal.a] && !!byId[goal.b] && after(goal.a, goal.b); break;
    case "parallel": ok = !!byId[goal.a] && !!byId[goal.b] && !after(goal.a, goal.b) && !after(goal.b, goal.a); break;
    case "only": ok = !!byId[goal.a] && byId[goal.a].needs.length === goal.b.length &&
                      goal.b.every(function (b) { return byId[goal.a].needs.indexOf(b) >= 0; }); break;
    case "gate": ok = !!byId[goal.a] && !!byId[goal.a].gate; break;
    case "jobs": ok = g.jobs.length === goal.n; break;
    default: ok = false;
  }
  return ok;
};

/* Generated Jenkins decision exercises */
AWSL.practice.push(...[
  {
    "id": "jenkins-agent",
    "type": "decision",
    "platform": "jenkins",
    "level": "Intermediate",
    "title": "Find the missing agent",
    "task": "The build stays queued: no online agent has the requested label. Choose the fix that keeps builds off the controller.",
    "hint": "Compare the requested label with the labels and connection state of your configured agents.",
    "lesson": "jenkins-fundamentals",
    "focus": [
      "n2",
      "n3"
    ],
    "start": "agent { label 'linux-node' }\n// Queue: no nodes with label linux-node are online",
    "goals": [
      {
        "label": "Choose a fix that addresses the cause."
      }
    ],
    "choices": [
      {
        "label": "Add executors to the controller.",
        "feedback": "The label is still unmatched and builds would share the controller filesystem.",
        "correct": false,
        "code": ""
      },
      {
        "label": "Connect a separate, correctly labelled agent with the required tools.",
        "feedback": "An online linux-node agent with free executor capacity can accept the queued work.",
        "correct": true,
        "code": "agent { label 'linux-node' }\n// Configure a separate online agent labelled linux-node; install required tools."
      },
      {
        "label": "Increase the pipeline timeout.",
        "feedback": "Waiting longer does not create a matching agent.",
        "correct": false,
        "code": ""
      }
    ]
  },
  {
    "id": "jenkins-parallel",
    "type": "decision",
    "platform": "jenkins",
    "level": "Intermediate",
    "title": "Join checks before release",
    "task": "Deploy is inside the same parallel block as Test. A release can start before tests finish. Where should it go?",
    "hint": "Sibling stages inside parallel can overlap; a stage after the parallel parent waits for it.",
    "lesson": "jenkins-controls",
    "focus": [
      "n1",
      "n2",
      "n3",
      "n4"
    ],
    "start": "stage('Checks') {\n  parallel {\n    stage('Test') { steps { sh 'node tools/check_content.js' } }\n    stage('Deploy') { steps { echo 'publish' } }\n  }\n}",
    "goals": [
      {
        "label": "Choose a fix that addresses the cause."
      }
    ],
    "choices": [
      {
        "label": "Rename Deploy to Release.",
        "feedback": "Stage names do not change parallel scheduling.",
        "correct": false,
        "code": ""
      },
      {
        "label": "Add a sleep before deployment.",
        "feedback": "A delay is not a dependency; tests can take longer or fail.",
        "correct": false,
        "code": ""
      },
      {
        "label": "Move Deploy after Checks and require approval.",
        "feedback": "The parallel stage joins before the gated release stage starts.",
        "correct": true,
        "code": "stage('Checks') {\n  parallel {\n    stage('Lint') { steps { sh 'node tools/check_security.js' } }\n    stage('Test') { steps { sh 'node tools/check_content.js' } }\n  }\n}\nstage('Deploy') {\n  input { message 'Publish the reviewed artifact?' }\n  steps { echo 'Approved release' }\n}"
      }
    ]
  },
  {
    "id": "jenkins-cleanup",
    "type": "decision",
    "platform": "jenkins",
    "level": "Intermediate",
    "title": "Clean after a failed test",
    "task": "The test fails, so the later Cleanup stage is skipped and workspace files remain. Choose the correct completion handler.",
    "hint": "A normal stage follows success scheduling. A post condition can cover failure too.",
    "lesson": "jenkinsfile",
    "focus": [
      "n2",
      "n4",
      "n5"
    ],
    "start": "stage('Test') { steps { sh 'exit 1' } }\nstage('Cleanup') { steps { deleteDir() } }",
    "goals": [
      {
        "label": "Choose a fix that addresses the cause."
      }
    ],
    "choices": [
      {
        "label": "Put deleteDir in post always.",
        "feedback": "With an allocated workspace, always cleans up after success, failure or abort. Archive diagnostics first.",
        "correct": true,
        "code": "post {\n  always { deleteDir() }\n}"
      },
      {
        "label": "Add || true to the failing test.",
        "feedback": "That masks a required test failure and can allow an invalid release.",
        "correct": false,
        "code": ""
      },
      {
        "label": "Use post success for cleanup.",
        "feedback": "success does not cover the failed test in this scenario.",
        "correct": false,
        "code": ""
      }
    ]
  },
  {
    "id": "jenkins-identity",
    "type": "decision",
    "platform": "jenkins",
    "level": "Intermediate",
    "title": "Give the AWS agent an identity",
    "task": "An EC2 agent cannot find AWS credentials. The team proposes copying GitHub Actions OIDC settings into Jenkins. Choose the supported setup for this lab.",
    "hint": "The caller is an EC2 workload. It does not automatically receive a GitHub identity token.",
    "lesson": "jenkins-aws",
    "focus": [
      "n0",
      "n1",
      "n2"
    ],
    "start": "aws sts get-caller-identity --profile blueprint-deploy\n# Unable to locate credentials",
    "goals": [
      {
        "label": "Choose a fix that addresses the cause."
      }
    ],
    "choices": [
      {
        "label": "Commit AWS access keys in Jenkinsfile.",
        "feedback": "Repository history would expose long-lived credentials.",
        "correct": false,
        "code": ""
      },
      {
        "label": "Use an EC2 instance profile and an authorized role profile.",
        "feedback": "The CLI can obtain temporary source credentials from instance metadata and assume the authorized role. Limit access to trusted builds.",
        "correct": true,
        "code": "# AWS CLI config on the trusted EC2 agent; replace the example ARN.\n[profile blueprint-deploy]\nrole_arn = arn:aws:iam::111122223333:role/BlueprintDeploy\ncredential_source = Ec2InstanceMetadata\nregion = us-east-1"
      },
      {
        "label": "Add GitHub id-token: write to Jenkinsfile.",
        "feedback": "That is GitHub workflow syntax; it cannot issue a Jenkins token.",
        "correct": false,
        "code": ""
      }
    ]
  }
]);
