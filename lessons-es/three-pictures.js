/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("three-pictures", {
  "t": "Tres tipos de dibujos",
  "s": "Un dibujo sirve si responde una pregunta. ¿Necesitas estructura del archivo, orden de ejecución o relaciones de infraestructura?",
  "learn": [
    "Un árbol YAML muestra estructura",
    "El grafo de infraestructura muestra recursos",
    "Cambia de dibujo con intención"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Árbol YAML"
    ],
    "n1": [
      "Jobs"
    ],
    "n2": [
      "Recursos"
    ],
    "n3": [
      "Analizador"
    ],
    "n4": [
      "Planificador"
    ],
    "n5": [
      "AWS"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Elige la pregunta",
      "title": "Elige la pregunta",
      "body": [
        "Un dibujo sirve si responde una pregunta. ¿Necesitas estructura del archivo, orden de ejecución o relaciones de infraestructura?"
      ]
    },
    {
      "short": "Un árbol YAML muestra estructura",
      "title": "Un árbol YAML muestra estructura",
      "body": [
        "El árbol indica qué mapa contiene cada propiedad. Ayuda a detectar needs bajo el padre incorrecto."
      ]
    },
    {
      "short": "El grafo muestra requisitos",
      "title": "El grafo muestra requisitos",
      "body": [
        "Los jobs son nodos y las dependencias flechas. Ramas paralelas y aprobaciones se ven mejor que en un archivo largo."
      ]
    },
    {
      "short": "El grafo de infraestructura muestra recursos",
      "title": "El grafo de infraestructura muestra recursos",
      "body": [
        "Un bucket y una distribución son recursos, no jobs. Sus relaciones explican la arquitectura después de desplegar."
      ]
    },
    {
      "short": "No deduzcas una red desde needs",
      "title": "No deduzcas una red desde needs",
      "body": [
        "Una flecha de lint a deploy indica orden, no tráfico de red. Lee la leyenda antes de seguir un fallo."
      ]
    },
    {
      "short": "Cambia de dibujo con intención",
      "title": "Cambia de dibujo con intención",
      "body": [
        "Corrige estructura en el archivo, orden en el grafo de jobs y acceso entre servicios en arquitectura.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Estructura, planificación y arquitectura necesitan dibujos distintos."
    }
  ]
});
