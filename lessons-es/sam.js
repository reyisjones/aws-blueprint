/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("sam", {
  "t": "Serverless con AWS SAM",
  "s": "Una función necesita código, permisos y eventos. SAM ofrece definiciones concisas para estos patrones.",
  "learn": [
    "SAM extiende CloudFormation",
    "Prueba localmente con límites",
    "Observa eventos y limpia"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Evento"
    ],
    "n1": [
      "Función"
    ],
    "n2": [
      "Plantilla SAM"
    ],
    "n3": [
      "Compilar"
    ],
    "n4": [
      "CloudFormation"
    ],
    "n5": [
      "Registros"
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
      "short": "Serverless aún tiene infraestructura",
      "title": "Serverless aún tiene infraestructura",
      "body": [
        "Una función necesita código, permisos y eventos. SAM ofrece definiciones concisas para estos patrones."
      ]
    },
    {
      "short": "SAM extiende CloudFormation",
      "title": "SAM extiende CloudFormation",
      "body": [
        "Una plantilla SAM usa una transformación y tipos serverless. El despliegue expande esas definiciones a recursos CloudFormation."
      ]
    },
    {
      "short": "Compila los artefactos",
      "title": "Compila los artefactos",
      "body": [
        "sam build prepara artefactos. Las dependencias cambian por lenguaje y runtime; comprueba los requisitos."
      ]
    },
    {
      "short": "Prueba localmente con límites",
      "title": "Prueba localmente con límites",
      "body": [
        "SAM CLI admite invocación local y pruebas de API. No reproduce todo IAM, entrega de eventos ni comportamiento de servicios."
      ]
    },
    {
      "short": "Revisa el despliegue",
      "title": "Revisa el despliegue",
      "body": [
        "El despliegue aún usa permisos de AWS y ciclo de CloudFormation. Revisa recursos generados, parámetros y cambios antes de ejecutar."
      ]
    },
    {
      "short": "Observa eventos y limpia",
      "title": "Observa eventos y limpia",
      "body": [
        "Usa registros y métricas para entender fallos. Revisa retención y elimina el stack al terminar; serverless no significa costo cero.",
        "Lee la <a href=\"https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Serverless elimina administración de servidores, no permisos ni operación."
    }
  ]
});
