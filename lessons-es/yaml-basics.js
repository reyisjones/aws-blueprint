/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("yaml-basics", {
  "t": "YAML en 10 minutos",
  "s": "YAML describe valores y estructura. La plataforma decide qué significan jobs o stages. Un YAML válido puede ser un pipeline inválido.",
  "learn": [
    "Los mapas usan claves",
    "Pon comillas si hay ambigüedad",
    "Usa dos comprobaciones"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Mapa"
    ],
    "n1": [
      "Lista"
    ],
    "n2": [
      "Valor"
    ],
    "n3": [
      "Sangría"
    ],
    "n4": [
      "Bloque"
    ],
    "n5": [
      "Analizador"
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
      "short": "YAML representa datos",
      "title": "YAML representa datos",
      "body": [
        "YAML describe valores y estructura. La plataforma decide qué significan jobs o stages. Un YAML válido puede ser un pipeline inválido."
      ]
    },
    {
      "short": "Los mapas usan claves",
      "title": "Los mapas usan claves",
      "body": [
        "Un mapa contiene pares de clave y valor. Deja espacio tras los dos puntos. Las claves hermanas tienen la misma sangría."
      ],
      "code": "Mapa"
    },
    {
      "short": "Las listas usan guiones",
      "title": "Las listas usan guiones",
      "body": [
        "Una lista es una secuencia ordenada. Un paso puede ser un mapa en una lista. Sus propiedades pertenecen al mismo elemento."
      ],
      "code": "Lista"
    },
    {
      "short": "Pon comillas si hay ambigüedad",
      "title": "Pon comillas si hay ambigüedad",
      "body": [
        "Pon comillas en versiones y valores con puntuación confusa. Dos puntos seguidos de espacio pueden cambiar la interpretación."
      ]
    },
    {
      "short": "Conserva los saltos del script",
      "title": "Conserva los saltos del script",
      "body": [
        "El marcador literal conserva saltos de línea. Úsalo en scripts de varios comandos. La sangría aún determina el bloque."
      ],
      "code": "Bloque de script"
    },
    {
      "short": "Usa dos comprobaciones",
      "title": "Usa dos comprobaciones",
      "body": [
        "Primero revisa sintaxis YAML. Luego esquema de plataforma y grafo. El Playground ayuda a ver errores de estructura y dependencias.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "YAML válido es la primera comprobación; luego viene el significado."
    }
  ]
});
