/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("pipeline-run", {
  "t": "Mira un pipeline desplegar",
  "s": "Un commit inicia el flujo. Comprueba traducciones, JavaScript y CloudFormation antes de solicitar la vista previa.",
  "learn": [
    "Crea un conjunto de cambios",
    "Ejecuta el conjunto aprobado",
    "Prueba un fallo"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Validar"
    ],
    "n1": [
      "Conjunto de cambios"
    ],
    "n2": [
      "Aprobación"
    ],
    "n3": [
      "Ejecutar"
    ],
    "n4": [
      "Publicar"
    ],
    "n5": [
      "Prueba rápida"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Valida la entrada",
      "title": "Valida la entrada",
      "body": [
        "Un commit inicia el flujo. Comprueba traducciones, JavaScript y CloudFormation antes de solicitar la vista previa."
      ]
    },
    {
      "short": "Crea un conjunto de cambios",
      "title": "Crea un conjunto de cambios",
      "body": [
        "El job de revisión usa OIDC. Guarda cambios propuestos, destino, commit y hashes del sitio para revisar."
      ]
    },
    {
      "short": "Espera al revisor",
      "title": "Espera al revisor",
      "body": [
        "El entorno de producción necesita revisores configurados en GitHub. El archivo del flujo no crea esa protección."
      ]
    },
    {
      "short": "Ejecuta el conjunto aprobado",
      "title": "Ejecuta el conjunto aprobado",
      "body": [
        "El job descarga el artefacto revisado y ejecuta ese ARN. Espera a CloudFormation y muestra eventos si falla."
      ]
    },
    {
      "short": "Publica los archivos",
      "title": "Publica los archivos",
      "body": [
        "Solo se sube _site/. El script invalida la caché. No publica herramientas, infraestructura ni historial del repositorio."
      ]
    },
    {
      "short": "Prueba un fallo",
      "title": "Prueba un fallo",
      "body": [
        "Abre el Playground y haz fallar un job. Los dependientes deben omitirse. La prueba rápida comprueba URL y cabeceras después de publicar.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Un despliegue correcto aún necesita una prueba en vivo.",
      "code": "Validación local"
    }
  ]
});
