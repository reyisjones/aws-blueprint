/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("three-dialects", {
  "t": "Un pipeline, tres dialectos",
  "s": "La intención es validar, revisar, aprobar, ejecutar y verificar. Conserva esa frase al traducir sintaxis.",
  "learn": [
    "GitHub usa needs",
    "GitLab combina etapas y needs",
    "Compara grafos y políticas"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Intención"
    ],
    "n1": [
      "GitHub"
    ],
    "n2": [
      "CodePipeline"
    ],
    "n3": [
      "GitLab"
    ],
    "n4": [
      "Script"
    ],
    "n5": [
      "Plantilla"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Escribe primero la intención",
      "title": "Escribe primero la intención",
      "body": [
        "La intención es validar, revisar, aprobar, ejecutar y verificar. Conserva esa frase al traducir sintaxis."
      ]
    },
    {
      "short": "GitHub usa needs",
      "title": "GitHub usa needs",
      "body": [
        "Los jobs de GitHub usan needs y runs-on. Los revisores del entorno aportan aprobación en el servicio."
      ]
    },
    {
      "short": "AWS usa runOrder",
      "title": "AWS usa runOrder",
      "body": [
        "CodePipeline ordena etapas y grupos. CodeBuild puede ejecutar el script y una acción de CloudFormation administrar el stack."
      ]
    },
    {
      "short": "GitLab combina etapas y needs",
      "title": "GitLab combina etapas y needs",
      "body": [
        "GitLab combina orden de etapas y needs. Un despliegue manual bloqueante no debe quedar como job opcional."
      ]
    },
    {
      "short": "Mantén estables las capas inferiores",
      "title": "Mantén estables las capas inferiores",
      "body": [
        "Usa un contrato de script y una plantilla. Traducir no debe cambiar cuenta, arquitectura ni revisión."
      ]
    },
    {
      "short": "Compara grafos y políticas",
      "title": "Compara grafos y políticas",
      "body": [
        "Los grafos ayudan a comparar orden. Compara también permisos, retención y aprobaciones reales; el grafo no demuestra equivalencia completa.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Traduce la intención y verifica el comportamiento de cada plataforma."
    }
  ]
});
