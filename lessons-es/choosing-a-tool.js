/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("choosing-a-tool", {
  "t": "Elige una herramienta",
  "s": "Pregunta quién despliega, cómo se revisan cambios y dónde vive el estado. Elige una herramienta que el equipo pueda operar y depurar.",
  "learn": [
    "CloudFormation o CDK",
    "HCL o código de propósito general",
    "Evita CDKTF obsoleto"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "CloudFormation"
    ],
    "n1": [
      "CDK"
    ],
    "n2": [
      "SAM"
    ],
    "n3": [
      "Terraform / Tofu"
    ],
    "n4": [
      "Pulumi"
    ],
    "n5": [
      "Crossplane"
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
      "short": "Elige primero el flujo",
      "title": "Elige primero el flujo",
      "body": [
        "Pregunta quién despliega, cómo se revisan cambios y dónde vive el estado. Elige una herramienta que el equipo pueda operar y depurar."
      ]
    },
    {
      "short": "CloudFormation o CDK",
      "title": "CloudFormation o CDK",
      "body": [
        "Usa CloudFormation para plantillas directas de AWS. CDK añade lenguajes y constructos antes de CloudFormation. Ambos exigen entender el ciclo del stack."
      ]
    },
    {
      "short": "SAM para serverless",
      "title": "SAM para serverless",
      "body": [
        "SAM añade definiciones serverless concisas y una CLI de desarrollo. Extiende CloudFormation; no sustituye identidad ni permisos."
      ]
    },
    {
      "short": "HCL o código de propósito general",
      "title": "HCL o código de propósito general",
      "body": [
        "Terraform/OpenTofu usan HCL y proveedores. Pulumi ofrece lenguajes y proveedores. Compara estado, licencias, habilidades y recursos admitidos."
      ]
    },
    {
      "short": "Crossplane es un plano de control",
      "title": "Crossplane es un plano de control",
      "body": [
        "Crossplane crea planos de control basados en Kubernetes. Ese modelo difiere de ejecutar plan en un pipeline. Considera la plataforma que debes mantener."
      ]
    },
    {
      "short": "Evita CDKTF obsoleto",
      "title": "Evita CDKTF obsoleto",
      "body": [
        "CDK for Terraform quedó obsoleto en diciembre de 2025. Evítalo en proyectos nuevos. AWS CDK es otro proyecto; no confundas los nombres.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Elige el modelo de operación que el equipo pueda mantener."
    }
  ]
});
