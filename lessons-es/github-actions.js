/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("github-actions", {
  "t": "GitHub Actions",
  "s": "GitHub encuentra YAML en .github/workflows/. La validación corre para solicitudes de cambios; el despliegue se configura aparte.",
  "learn": [
    "Separa jobs y pasos",
    "Fija las acciones reutilizadas",
    "Descarga el artefacto revisado"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Push"
    ],
    "n1": [
      "Flujo"
    ],
    "n2": [
      "Ejecutor"
    ],
    "n3": [
      "Needs"
    ],
    "n4": [
      "Entorno"
    ],
    "n5": [
      "Artefacto"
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
      "short": "Lee la ubicación del flujo",
      "title": "Lee la ubicación del flujo",
      "body": [
        "GitHub encuentra YAML en .github/workflows/. La validación corre para solicitudes de cambios; el despliegue se configura aparte."
      ]
    },
    {
      "short": "Separa jobs y pasos",
      "title": "Separa jobs y pasos",
      "body": [
        "Los pasos de un job corren en su ejecutor. Los jobs pueden usar máquinas distintas. Declara needs para orden y artefactos para archivos."
      ]
    },
    {
      "short": "Limita permisos del flujo",
      "title": "Limita permisos del flujo",
      "body": [
        "Empieza con contents: read. Añade id-token: write solo donde se accede a AWS. No expongas despliegue a código no confiable."
      ]
    },
    {
      "short": "Fija las acciones reutilizadas",
      "title": "Fija las acciones reutilizadas",
      "body": [
        "Referencia el SHA completo del commit. Registra la versión oficial en un comentario y en docs/action-pins.json."
      ]
    },
    {
      "short": "Configura aprobación real",
      "title": "Configura aprobación real",
      "body": [
        "El campo environment identifica un destino. Los revisores se configuran en el repositorio y deben estar admitidos por su plan."
      ]
    },
    {
      "short": "Descarga el artefacto revisado",
      "title": "Descarga el artefacto revisado",
      "body": [
        "El job recibe compilación y revisión anteriores de la misma ejecución. Verifica hashes y no reconstruye después de aprobar.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Orden de jobs, artefactos y aprobación son controles separados."
    }
  ]
});
