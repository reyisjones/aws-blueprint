/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("terraform", {
  "t": "Terraform y OpenTofu: plan, apply y estado",
  "s": "El ejemplo HCL modela el mismo sitio privado. Terraform y OpenTofu usan proveedores para trabajar con las APIs.",
  "learn": [
    "Inicializa proveedores",
    "Guarda el plan revisado",
    "No mezcles propietarios del estado"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "HCL"
    ],
    "n1": [
      "Proveedor"
    ],
    "n2": [
      "Estado"
    ],
    "n3": [
      "Plan"
    ],
    "n4": [
      "Aplicar"
    ],
    "n5": [
      "AWS"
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
      "short": "Usa la misma arquitectura",
      "title": "Usa la misma arquitectura",
      "body": [
        "El ejemplo HCL modela el mismo sitio privado. Terraform y OpenTofu usan proveedores para trabajar con las APIs."
      ]
    },
    {
      "short": "Inicializa proveedores",
      "title": "Inicializa proveedores",
      "body": [
        "init instala los proveedores de la configuración. Guarda el archivo de bloqueo; no guardes estado ni credenciales en Git."
      ],
      "code": "Ejemplo HCL opcional"
    },
    {
      "short": "El estado relaciona código y recursos",
      "title": "El estado relaciona código y recursos",
      "body": [
        "El estado registra identidades y atributos de recursos. Puede incluir datos sensibles. Protege el almacenamiento y coordina escrituras."
      ]
    },
    {
      "short": "Guarda el plan revisado",
      "title": "Guarda el plan revisado",
      "body": [
        "plan muestra cambios. Guardarlo permite que apply use ese artefacto revisado. Trátalo como sensible y de corta duración."
      ],
      "code": "Revisa y aplica"
    },
    {
      "short": "Elige backend y bloqueo",
      "title": "Elige backend y bloqueo",
      "body": [
        "Un despliegue compartido necesita estado protegido y compartido. El backend S3 admite opciones de bloqueo. Verifica compatibilidad de tu versión."
      ]
    },
    {
      "short": "No mezcles propietarios del estado",
      "title": "No mezcles propietarios del estado",
      "body": [
        "Usa stacks separados para comparar ejemplos. No dejes que CloudFormation y HCL administren el mismo bucket. Revisa destroy antes de limpiar.",
        "Lee la <a href=\"https://developer.hashicorp.com/terraform/cli/commands/plan\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Protege el estado y aplica el plan que se revisó."
    }
  ]
});
