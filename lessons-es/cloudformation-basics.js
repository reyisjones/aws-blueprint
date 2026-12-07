/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("cloudformation-basics", {
  "t": "CloudFormation paso a paso",
  "s": "Lee samples/infra/site.yaml. Declara bucket privado, control del origen, política de caché, cabeceras y distribución.",
  "learn": [
    "Empieza en Resources",
    "Los parámetros muestran entradas",
    "Lee las salidas"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Parámetros"
    ],
    "n1": [
      "Recursos"
    ],
    "n2": [
      "Propiedades"
    ],
    "n3": [
      "Stack"
    ],
    "n4": [
      "Eventos"
    ],
    "n5": [
      "Salidas"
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
      "short": "Abre la plantilla real",
      "title": "Abre la plantilla real",
      "body": [
        "Lee samples/infra/site.yaml. Declara bucket privado, control del origen, política de caché, cabeceras y distribución."
      ]
    },
    {
      "short": "Empieza en Resources",
      "title": "Empieza en Resources",
      "body": [
        "Cada recurso tiene un identificador lógico y Type. El identificador referencia la plantilla, no necesariamente el nombre desplegado."
      ],
      "code": "Declaración de recurso"
    },
    {
      "short": "Properties configura el servicio",
      "title": "Properties configura el servicio",
      "body": [
        "Consulta las propiedades permitidas en la referencia del tipo. El bloqueo público y la propiedad del bucket son decisiones explícitas."
      ]
    },
    {
      "short": "Los parámetros muestran entradas",
      "title": "Los parámetros muestran entradas",
      "body": [
        "El despliegue predeterminado no necesita dominio. Los parámetros opcionales añaden nombre propio, certificado y zona DNS existente."
      ]
    },
    {
      "short": "Espera el resultado",
      "title": "Espera el resultado",
      "body": [
        "Valida sintaxis, revisa, ejecuta y espera al stack. Si falla un recurso, lee el motivo antes de reintentar."
      ]
    },
    {
      "short": "Lee las salidas",
      "title": "Lee las salidas",
      "body": [
        "Las salidas muestran bucket, distribución y URL. Los scripts leen estos valores en vez de adivinar los nombres generados.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "La plantilla describe recursos; el stack administra una instancia.",
      "code": "Fragmento de salida"
    }
  ]
});
