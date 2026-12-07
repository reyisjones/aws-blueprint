/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("aws-codepipeline", {
  "t": "AWS CodePipeline, CodeBuild y CodeDeploy",
  "s": "CodePipeline coordina etapas y acciones. Pasa artefactos entre integraciones en vez de ejecutar cada comando.",
  "learn": [
    "Los comandos van en buildspec",
    "La aprobación debe ir antes",
    "Elige el origen deliberadamente"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Origen"
    ],
    "n1": [
      "CodePipeline"
    ],
    "n2": [
      "CodeBuild"
    ],
    "n3": [
      "Aprobación"
    ],
    "n4": [
      "CloudFormation"
    ],
    "n5": [
      "CodeDeploy"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Orquestar es una responsabilidad",
      "title": "Orquestar es una responsabilidad",
      "body": [
        "CodePipeline coordina etapas y acciones. Pasa artefactos entre integraciones en vez de ejecutar cada comando."
      ]
    },
    {
      "short": "Los comandos van en buildspec",
      "title": "Los comandos van en buildspec",
      "body": [
        "CodeBuild ejecuta las fases definidas. finally corre después de los comandos de su fase, incluso si falla un comando."
      ]
    },
    {
      "short": "runOrder crea grupos",
      "title": "runOrder crea grupos",
      "body": [
        "Dentro de una etapa, valores iguales corren en paralelo. Los mayores esperan a grupos anteriores. El orden de etapas añade otro límite."
      ]
    },
    {
      "short": "La aprobación debe ir antes",
      "title": "La aprobación debe ir antes",
      "body": [
        "Aprobación y ejecución con el mismo runOrder pueden empezar juntas. Pon la ejecución en un grupo o etapa posterior."
      ]
    },
    {
      "short": "CodeDeploy tiene otro propósito",
      "title": "CodeDeploy tiene otro propósito",
      "body": [
        "CodeDeploy automatiza despliegues a destinos de cómputo admitidos. No hace falta para subir este sitio a S3. Usamos CloudFormation para infraestructura."
      ]
    },
    {
      "short": "Elige el origen deliberadamente",
      "title": "Elige el origen deliberadamente",
      "body": [
        "CodeCommit volvió a disponibilidad general en noviembre de 2025. El ejemplo nativo usa un ZIP en S3 con versiones. Evita consejos antiguos de cierre.",
        "Lee la <a href=\"https://docs.aws.amazon.com/codepipeline/latest/userguide/action-requirements.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Las etapas y runOrder determinan cuándo pueden iniciar las acciones."
    }
  ]
});
