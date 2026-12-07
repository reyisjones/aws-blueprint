/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("change-sets", {
  "t": "Revisa cambios con conjuntos de cambios",
  "s": "El conjunto enumera cambios propuestos. Add indica un recurso nuevo. Crear la vista previa no aprovisiona la carga propuesta.",
  "learn": [
    "Modificar requiere revisión",
    "Reemplazar añade riesgo",
    "Ejecuta el conjunto revisado"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Añadir +"
    ],
    "n1": [
      "Modificar ~"
    ],
    "n2": [
      "Eliminar −"
    ],
    "n3": [
      "Reemplazar ⇄"
    ],
    "n4": [
      "Sin cambios"
    ],
    "n5": [
      "Aprobación"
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
      "short": "Añadir indica un recurso nuevo",
      "title": "Añadir indica un recurso nuevo",
      "body": [
        "El conjunto enumera cambios propuestos. Add indica un recurso nuevo. Crear la vista previa no aprovisiona la carga propuesta."
      ]
    },
    {
      "short": "Modificar requiere revisión",
      "title": "Modificar requiere revisión",
      "body": [
        "Modify puede cambiar propiedades. Lee detalles y Replacement, no solo la acción principal."
      ]
    },
    {
      "short": "Eliminar afecta datos reales",
      "title": "Eliminar afecta datos reales",
      "body": [
        "Remove saca un recurso de la administración según su política de eliminación. Revisa retención y copias antes de aprobar."
      ]
    },
    {
      "short": "Reemplazar añade riesgo",
      "title": "Reemplazar añade riesgo",
      "body": [
        "Un reemplazo puede crear un recurso nuevo y retirar el anterior. Replacement puede ser True, False o Conditional. Nuestro símbolo es didáctico."
      ]
    },
    {
      "short": "Sin cambios es un resultado válido",
      "title": "Sin cambios es un resultado válido",
      "body": [
        "Una plantilla sin cambios puede producir un conjunto vacío. Distingue ese resultado de errores de permisos, validación o red."
      ]
    },
    {
      "short": "Ejecuta el conjunto revisado",
      "title": "Ejecuta el conjunto revisado",
      "body": [
        "Aprueba el ARN exacto y el commit. La vista previa no garantiza éxito. Si cambia el stack, crea una revisión nueva.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Revisa el riesgo de reemplazo y ejecuta el conjunto exacto.",
      "code": "Revisa los cambios"
    }
  ]
});
