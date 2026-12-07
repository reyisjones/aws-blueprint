/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("cdk", {
  "t": "AWS CDK: código que se vuelve CloudFormation",
  "s": "AWS CDK permite describir infraestructura con lenguajes de programación. El ejemplo TypeScript usa constructos de bajo nivel para reflejar los tipos de YAML.",
  "learn": [
    "Los constructos crean un modelo",
    "El bootstrap es preparación aparte",
    "Compara la misma arquitectura"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "TypeScript"
    ],
    "n1": [
      "Constructos"
    ],
    "n2": [
      "Síntesis"
    ],
    "n3": [
      "Plantilla"
    ],
    "n4": [
      "CloudFormation"
    ],
    "n5": [
      "Recursos"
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
      "short": "Empieza con código",
      "title": "Empieza con código",
      "body": [
        "AWS CDK permite describir infraestructura con lenguajes de programación. El ejemplo TypeScript usa constructos de bajo nivel para reflejar los tipos de YAML."
      ]
    },
    {
      "short": "Los constructos crean un modelo",
      "title": "Los constructos crean un modelo",
      "body": [
        "Un constructo añade infraestructura al modelo. Uno de alto nivel puede crear varios recursos; revisa el resultado de síntesis."
      ]
    },
    {
      "short": "Sintetiza antes de desplegar",
      "title": "Sintetiza antes de desplegar",
      "body": [
        "cdk synth produce plantillas de CloudFormation. La síntesis local es útil, pero no demuestra un despliegue correcto."
      ],
      "code": "Ejemplo CDK opcional"
    },
    {
      "short": "El bootstrap es preparación aparte",
      "title": "El bootstrap es preparación aparte",
      "body": [
        "Los despliegues habituales usan recursos de bootstrap en cuenta y región destino. Revisa sus roles y permisos antes de crearlos."
      ]
    },
    {
      "short": "CloudFormation aún despliega",
      "title": "CloudFormation aún despliega",
      "body": [
        "CDK envía el stack sintetizado a CloudFormation. Aún importan eventos, reemplazos y reversiones."
      ]
    },
    {
      "short": "Compara la misma arquitectura",
      "title": "Compara la misma arquitectura",
      "body": [
        "Lee site.ts junto a site.yaml. Sigue referencias de bucket, OAC y distribución. Cambia la organización del código, pero reconoces las responsabilidades.",
        "Lee la <a href=\"https://docs.aws.amazon.com/cdk/v2/guide/deploy.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "El código CDK se convierte en CloudFormation antes de aprovisionar."
    }
  ]
});
