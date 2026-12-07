/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jobs-needs", {
  "t": "Jobs, needs y etapas",
  "s": "Agrupa comandos relacionados en un job. Una dependencia indica cuándo puede empezar; no mueve archivos automáticamente entre máquinas.",
  "learn": [
    "Los jobs independientes coinciden",
    "Las etapas agrupan y ordenan",
    "Los artefactos llevan archivos"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Compilar"
    ],
    "n1": [
      "Lint"
    ],
    "n2": [
      "Probar"
    ],
    "n3": [
      "Unir"
    ],
    "n4": [
      "Aprobación"
    ],
    "n5": [
      "Desplegar"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Un job es una unidad de trabajo",
      "title": "Un job es una unidad de trabajo",
      "body": [
        "Agrupa comandos relacionados en un job. Una dependencia indica cuándo puede empezar; no mueve archivos automáticamente entre máquinas."
      ]
    },
    {
      "short": "Los jobs independientes coinciden",
      "title": "Los jobs independientes coinciden",
      "body": [
        "Dos jobs que solo necesitan build pueden ejecutarse en paralelo. Una dependencia innecesaria hace más lento el pipeline."
      ]
    },
    {
      "short": "Une todas las comprobaciones",
      "title": "Une todas las comprobaciones",
      "body": [
        "El despliegue debe depender de todas las comprobaciones requeridas. Depender solo de test puede dejar fuera a lint."
      ],
      "code": "Dependencia de GitHub"
    },
    {
      "short": "Las etapas agrupan y ordenan",
      "title": "Las etapas agrupan y ordenan",
      "body": [
        "El orden de GitLab añade esperas predeterminadas. Las etapas y runOrder de CodePipeline definen grupos. Lee reglas de plataforma, no solo sangría."
      ]
    },
    {
      "short": "Los ciclos no pueden iniciar",
      "title": "Los ciclos no pueden iniciar",
      "body": [
        "Si build necesita deploy y deploy necesita build, ninguno está listo. Un bucle rojo identifica ese ciclo."
      ]
    },
    {
      "short": "Los artefactos llevan archivos",
      "title": "Los artefactos llevan archivos",
      "body": [
        "Usa subida y descarga explícita de artefactos entre jobs. Conserva la relación entre archivo revisado y commit durante todo el despliegue.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Las dependencias ordenan trabajo; los artefactos trasladan archivos."
    }
  ]
});
