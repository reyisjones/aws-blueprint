/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("gitlab-ci", {
  "t": "GitLab CI",
  "s": "GitLab lee .gitlab-ci.yml. Los jobs usan script y pueden agruparse en etapas. Valida también con CI Lint.",
  "learn": [
    "Las etapas añaden esperas",
    "Haz bloqueante la aprobación",
    "Reutiliza el script"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Commit"
    ],
    "n1": [
      "Etapas"
    ],
    "n2": [
      "Job"
    ],
    "n3": [
      "Needs"
    ],
    "n4": [
      "Manual"
    ],
    "n5": [
      "AWS STS"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Empieza por el archivo raíz",
      "title": "Empieza por el archivo raíz",
      "body": [
        "GitLab lee .gitlab-ci.yml. Los jobs usan script y pueden agruparse en etapas. Valida también con CI Lint."
      ]
    },
    {
      "short": "Las etapas añaden esperas",
      "title": "Las etapas añaden esperas",
      "body": [
        "Sin needs explícito, los jobs suelen esperar a etapas anteriores. Los de una misma etapa pueden correr en paralelo."
      ]
    },
    {
      "short": "Needs acorta la ruta",
      "title": "Needs acorta la ruta",
      "body": [
        "Usa needs para requisitos reales. No permitas publicar antes de una prueba obligatoria."
      ]
    },
    {
      "short": "Haz bloqueante la aprobación",
      "title": "Haz bloqueante la aprobación",
      "body": [
        "Un job manual puede ser opcional según configuración. Usa allow_failure: false si la aprobación debe bloquear."
      ],
      "code": "Job manual bloqueante"
    },
    {
      "short": "Usa tokens de identidad para AWS",
      "title": "Usa tokens de identidad para AWS",
      "body": [
        "Configura id_tokens y confianza en IAM. Usa una sesión temporal de STS; no variables JWT antiguas eliminadas."
      ]
    },
    {
      "short": "Reutiliza el script",
      "title": "Reutiliza el script",
      "body": [
        "El ejemplo llama a deploy.sh. Conserva artefactos de revisión entre la vista previa y el job manual.",
        "Lee la <a href=\"https://docs.gitlab.com/ci/yaml/\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Usa un job manual explícitamente bloqueante para aprobar."
    }
  ]
});
