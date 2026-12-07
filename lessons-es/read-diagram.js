/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("read-diagram", {
  "t": "Lee un diagrama de arquitectura",
  "s": "Un diagrama es un modelo. Decide si explica solicitudes, recursos u orden de despliegue antes de seguir las flechas.",
  "learn": [
    "Lee las cajas",
    "Busca límites de confianza",
    "Comprueba qué falta"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Navegador"
    ],
    "n1": [
      "CloudFront"
    ],
    "n2": [
      "S3"
    ],
    "n3": [
      "IAM"
    ],
    "n4": [
      "Pipeline"
    ],
    "n5": [
      "Límite"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Pregunta qué explica el dibujo",
      "title": "Pregunta qué explica el dibujo",
      "body": [
        "Un diagrama es un modelo. Decide si explica solicitudes, recursos u orden de despliegue antes de seguir las flechas."
      ]
    },
    {
      "short": "Lee las cajas",
      "title": "Lee las cajas",
      "body": [
        "Identifica cada componente y su responsabilidad. En nuestro sitio S3 guarda archivos y CloudFront sirve respuestas en caché."
      ]
    },
    {
      "short": "Lee la dirección de las flechas",
      "title": "Lee la dirección de las flechas",
      "body": [
        "Sigue la solicitud del navegador a CloudFront y al origen. Una flecha de relación no siempre es una conexión de red. Lee su etiqueta."
      ]
    },
    {
      "short": "Busca límites de confianza",
      "title": "Busca límites de confianza",
      "body": [
        "Un bucket privado y un sitio público pueden coexistir. Identifica qué identidad cruza el límite y qué permite la política."
      ]
    },
    {
      "short": "Separa el despliegue",
      "title": "Separa el despliegue",
      "body": [
        "El pipeline sube archivos. Los visitantes los solicitan. Esas rutas tienen identidades y permisos distintos; sepáralas al depurar."
      ]
    },
    {
      "short": "Comprueba qué falta",
      "title": "Comprueba qué falta",
      "body": [
        "Pregunta dónde están DNS, certificados, permisos y monitoreo. Un diagrama sencillo es útil si conoces su alcance.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Lee responsabilidad, dirección y límite antes de seguir una flecha."
    }
  ]
});
