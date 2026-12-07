/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("why-iac", {
  "t": "Por qué usar infraestructura como código",
  "s": "Un sitio creado a mano puede funcionar, pero ¿puedes reconstruirlo? Una descripción repetible hace visible la configuración.",
  "learn": [
    "Declara los recursos deseados",
    "Revisa antes de aplicar",
    "El código aún necesita operación"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Cambio manual"
    ],
    "n1": [
      "Plantilla"
    ],
    "n2": [
      "Revisión Git"
    ],
    "n3": [
      "Vista previa"
    ],
    "n4": [
      "Stack"
    ],
    "n5": [
      "Repetir"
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
      "short": "Los clics son difíciles de recordar",
      "title": "Los clics son difíciles de recordar",
      "body": [
        "Un sitio creado a mano puede funcionar, pero ¿puedes reconstruirlo? Una descripción repetible hace visible la configuración."
      ]
    },
    {
      "short": "Declara los recursos deseados",
      "title": "Declara los recursos deseados",
      "body": [
        "Una plantilla de CloudFormation describe recursos y propiedades. Es la entrada de una operación administrada sobre un stack."
      ]
    },
    {
      "short": "Revisa cambios en Git",
      "title": "Revisa cambios en Git",
      "body": [
        "Guarda la infraestructura junto a la aplicación. Una solicitud de cambios permite revisar una modificación pequeña antes de desplegar."
      ]
    },
    {
      "short": "Revisa antes de aplicar",
      "title": "Revisa antes de aplicar",
      "body": [
        "Usa un conjunto de cambios para revisar la actualización propuesta. La diferencia del archivo y la vista previa responden preguntas relacionadas pero distintas."
      ]
    },
    {
      "short": "Mantén explícita la configuración",
      "title": "Mantén explícita la configuración",
      "body": [
        "Usa parámetros para diferencias intencionales entre entornos. Evita editar a mano la plantilla para cada cuenta."
      ]
    },
    {
      "short": "El código aún necesita operación",
      "title": "El código aún necesita operación",
      "body": [
        "IaC no elimina costos ni fallos. Lee eventos, protege datos y prueba la recuperación. Git aporta evidencia, no seguridad automática.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Las descripciones revisables hacen repetibles los cambios."
    }
  ]
});
