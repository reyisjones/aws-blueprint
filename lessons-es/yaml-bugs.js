/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("yaml-bugs", {
  "t": "Errores comunes de YAML",
  "s": "Si no puede leerse el archivo, no hay grafo útil. Empieza en la línea indicada y revisa las anteriores.",
  "learn": [
    "No uses tabuladores",
    "Declara etapas de GitLab",
    "Cambia una cosa y revisa"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Sangría"
    ],
    "n1": [
      "ID de job"
    ],
    "n2": [
      "Needs"
    ],
    "n3": [
      "Etapa"
    ],
    "n4": [
      "Ciclo"
    ],
    "n5": [
      "Línea"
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
      "short": "Primero corrige sintaxis",
      "title": "Primero corrige sintaxis",
      "body": [
        "Si no puede leerse el archivo, no hay grafo útil. Empieza en la línea indicada y revisa las anteriores."
      ]
    },
    {
      "short": "No uses tabuladores",
      "title": "No uses tabuladores",
      "body": [
        "Usa espacios para sangría. El editor inserta dos espacios cuando pulsas Tab."
      ]
    },
    {
      "short": "Usa IDs, no nombres visibles",
      "title": "Usa IDs, no nombres visibles",
      "body": [
        "needs de GitHub referencia la clave bajo jobs. El nombre visible puede tener espacios sin ser un ID de dependencia."
      ]
    },
    {
      "short": "Declara etapas de GitLab",
      "title": "Declara etapas de GitLab",
      "body": [
        "Un job no puede usar una etapa personalizada sin declarar. Añádela en orden y revisa las flechas resultantes."
      ]
    },
    {
      "short": "Revisa runOrder numérico",
      "title": "Revisa runOrder numérico",
      "body": [
        "runOrder es un entero positivo. Valores iguales significan paralelismo; aprobación y ejecución no deben compartir grupo."
      ]
    },
    {
      "short": "Cambia una cosa y revisa",
      "title": "Cambia una cosa y revisa",
      "body": [
        "Usa Problemas para ir a una línea. Corrige un error, deja que se redibuje el grafo y verifica la ruta requerida.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Usa línea y grafo juntos para comprobar la corrección."
    }
  ]
});
