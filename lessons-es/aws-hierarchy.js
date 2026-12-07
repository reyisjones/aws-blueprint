/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("aws-hierarchy", {
  "t": "Dónde viven las cosas en AWS",
  "s": "Una cuenta de AWS posee recursos y separa accesos y costos. Puedes leer todo el curso sin crear una. Los despliegues opcionales pueden tener costo.",
  "learn": [
    "Protege al usuario raíz",
    "Los límites no conceden permisos",
    "Identifica el destino"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Organización"
    ],
    "n1": [
      "OU"
    ],
    "n2": [
      "Cuenta"
    ],
    "n3": [
      "Región"
    ],
    "n4": [
      "Recurso"
    ],
    "n5": [
      "Etiquetas"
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
      "short": "Empieza con una cuenta",
      "title": "Empieza con una cuenta",
      "body": [
        "Una cuenta de AWS posee recursos y separa accesos y costos. Puedes leer todo el curso sin crear una. Los despliegues opcionales pueden tener costo."
      ]
    },
    {
      "short": "Protege al usuario raíz",
      "title": "Protege al usuario raíz",
      "body": [
        "El usuario raíz tiene acceso amplio. Protégelo con MFA. Para trabajar usa acceso federado y credenciales temporales. No crees una clave de acceso para seguir este curso."
      ]
    },
    {
      "short": "Una organización agrupa cuentas",
      "title": "Una organización agrupa cuentas",
      "body": [
        "AWS Organizations administra varias cuentas. Una unidad organizativa, u OU, agrupa cuentas para gobernarlas. Una cuenta independiente no necesita una organización."
      ]
    },
    {
      "short": "Los límites no conceden permisos",
      "title": "Los límites no conceden permisos",
      "body": [
        "Una política de control de servicios puede limitar permisos en las cuentas miembro. No concede acceso. Una política de IAM aún debe permitir la acción."
      ]
    },
    {
      "short": "Comprueba la región",
      "title": "Comprueba la región",
      "body": [
        "Muchos recursos pertenecen a una región. Algunos servicios tienen alcance global. Un recurso que parece perdido puede estar en otra cuenta o región."
      ]
    },
    {
      "short": "Las etiquetas describen recursos",
      "title": "Las etiquetas describen recursos",
      "body": [
        "Las etiquetas son metadatos de clave y valor, como environment=dev. No son un contenedor universal de ciclo de vida. Borrar una etiqueta no borra todos sus recursos."
      ]
    },
    {
      "short": "Verifica antes de cambiar",
      "title": "Verifica antes de cambiar",
      "body": [
        "Comprueba la identidad antes de desplegar. La cuenta de la respuesta debe ser la deseada. Revisa también la región y las notas de costos."
      ],
      "code": "Comprueba la identidad"
    },
    {
      "short": "Identifica el destino",
      "title": "Identifica el destino",
      "body": [
        "Antes de desplegar identifica cuenta, región y stack. Separa desarrollo de producción. Revisa la facturación y elimina los recursos de aprendizaje al terminar.",
        "Lee la <a href=\"https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Cuenta y región identifican el destino; las etiquetas lo describen."
    }
  ]
});
