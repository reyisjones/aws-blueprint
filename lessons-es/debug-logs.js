/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("debug-logs", {
  "t": "Lee los registros",
  "s": "Antes de cambiar código anota commit, cuenta, región y job. Los registros de otra ejecución pueden parecer relevantes sin serlo.",
  "learn": [
    "Lee el primer comando fallido",
    "CodeBuild explica comandos",
    "Controla el diagnóstico"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Fallo"
    ],
    "n1": [
      "Registro del job"
    ],
    "n2": [
      "Eventos del stack"
    ],
    "n3": [
      "Registro CodeBuild"
    ],
    "n4": [
      "CloudTrail"
    ],
    "n5": [
      "Corrección"
    ]
  },
  "edges": {
    "e0": "siguiente concepto",
    "e1": "siguiente concepto",
    "e2": "siguiente concepto",
    "e3": "siguiente concepto",
    "e4": "siguiente concepto"
  },
  "steps": [
    {
      "short": "Anota destino y hora",
      "title": "Anota destino y hora",
      "body": [
        "Antes de cambiar código anota commit, cuenta, región y job. Los registros de otra ejecución pueden parecer relevantes sin serlo."
      ]
    },
    {
      "short": "Lee el primer comando fallido",
      "title": "Lee el primer comando fallido",
      "body": [
        "Busca el primer job rojo y su primer paso fallido. Lee el contexto, no solo el mensaje genérico de salida."
      ]
    },
    {
      "short": "Los eventos identifican recursos",
      "title": "Los eventos identifican recursos",
      "body": [
        "Los eventos muestran IDs lógicos, estados y motivos. Lee los motivos de CREATE_FAILED o UPDATE_FAILED antes de culpar a la sintaxis."
      ],
      "code": "Consulta eventos del stack"
    },
    {
      "short": "CodeBuild explica comandos",
      "title": "CodeBuild explica comandos",
      "body": [
        "Abre la fase fallida y su flujo de registros en CloudWatch. Un fallo de comando y uno de artefactos ocurren en etapas distintas."
      ]
    },
    {
      "short": "Usa CloudTrail para identidad",
      "title": "Usa CloudTrail para identidad",
      "body": [
        "Para una acción inesperada relaciona hora, rol y solicitud. CloudTrail complementa registros de comandos; no sustituye diagnóstico de aplicación."
      ]
    },
    {
      "short": "Controla el diagnóstico",
      "title": "Controla el diagnóstico",
      "body": [
        "Los registros detallados pueden revelar información sensible. Comparte extractos redactados, corrige la primera causa y quita trazas temporales.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Relaciona el mismo commit, cuenta, región y hora en los registros."
    }
  ]
});
