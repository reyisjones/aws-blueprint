/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("monitoring", {
  "t": "Monitoreo: CloudWatch y CloudTrail",
  "s": "El éxito del despliegue describe un cambio. El monitoreo describe lo que pasa después. Decide qué señal mostraría una falla.",
  "learn": [
    "Las métricas muestran tendencias",
    "Los registros explican fallos",
    "Relaciona hora e identidad"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Aplicación"
    ],
    "n1": [
      "Métricas"
    ],
    "n2": [
      "Alarma"
    ],
    "n3": [
      "Registros"
    ],
    "n4": [
      "CloudTrail"
    ],
    "n5": [
      "Operador"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Un despliegue verde no es salud",
      "title": "Un despliegue verde no es salud",
      "body": [
        "El éxito del despliegue describe un cambio. El monitoreo describe lo que pasa después. Decide qué señal mostraría una falla."
      ]
    },
    {
      "short": "Las métricas muestran tendencias",
      "title": "Las métricas muestran tendencias",
      "body": [
        "Las métricas de CloudWatch siguen medidas numéricas. Revisa solicitudes, errores y latencia en un intervalo útil."
      ]
    },
    {
      "short": "Las alarmas necesitan respuesta",
      "title": "Las alarmas necesitan respuesta",
      "body": [
        "Una alarma evalúa una métrica según condiciones configuradas. Elige un umbral y una acción comprensible."
      ]
    },
    {
      "short": "Los registros explican fallos",
      "title": "Los registros explican fallos",
      "body": [
        "CloudWatch Logs reúne registros de aplicaciones y servicios. Define la retención. La ingesta y almacenamiento pueden generar cargos."
      ]
    },
    {
      "short": "CloudTrail registra actividad de API",
      "title": "CloudTrail registra actividad de API",
      "body": [
        "CloudTrail ayuda a saber quién llamó a una API de AWS. El historial incluye eventos regionales recientes de administración; los eventos de datos requieren configuración aparte."
      ]
    },
    {
      "short": "Relaciona hora e identidad",
      "title": "Relaciona hora e identidad",
      "body": [
        "Relaciona la hora del despliegue fallido con eventos del stack y actividad de API. Las señales de salud y auditoría responden preguntas distintas.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Las señales de salud y la auditoría de API responden preguntas distintas."
    }
  ]
});
