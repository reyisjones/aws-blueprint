/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("cloudformation-dependencies", {
  "t": "Dependencias y salidas",
  "s": "La política de un bucket necesita su identificador. Referenciar el bucket permite a CloudFormation inferir esa dependencia.",
  "learn": [
    "Ref depende del tipo",
    "DependsOn añade orden explícito",
    "No pongas secretos en salidas"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Bucket"
    ],
    "n1": [
      "Ref"
    ],
    "n2": [
      "GetAtt"
    ],
    "n3": [
      "Política"
    ],
    "n4": [
      "Salida"
    ],
    "n5": [
      "Importación"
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
      "short": "Las referencias implican orden",
      "title": "Las referencias implican orden",
      "body": [
        "La política de un bucket necesita su identificador. Referenciar el bucket permite a CloudFormation inferir esa dependencia."
      ]
    },
    {
      "short": "Ref depende del tipo",
      "title": "Ref depende del tipo",
      "body": [
        "Ref devuelve un parámetro o identificador según el tipo. En un bucket de S3 devuelve el nombre, no el ARN."
      ],
      "code": "Propiedad de la política"
    },
    {
      "short": "GetAtt lee un atributo",
      "title": "GetAtt lee un atributo",
      "body": [
        "GetAtt selecciona un atributo admitido. El origen usa RegionalDomainName del bucket; la política usa Arn."
      ],
      "code": "Propiedad del origen"
    },
    {
      "short": "DependsOn añade orden explícito",
      "title": "DependsOn añade orden explícito",
      "body": [
        "Usa DependsOn para orden que las referencias no expresan. No lo añadas a todo: las dependencias innecesarias eliminan paralelismo."
      ]
    },
    {
      "short": "Exporta una interfaz deliberada",
      "title": "Exporta una interfaz deliberada",
      "body": [
        "Una salida puede exportarse e importarse desde otro stack. ImportValue tiene límites de cuenta y región y conecta sus ciclos de vida."
      ]
    },
    {
      "short": "No pongas secretos en salidas",
      "title": "No pongas secretos en salidas",
      "body": [
        "Las salidas son interfaces útiles para nombres e identificadores. No pongas secretos en plantillas, salidas, registros ni capturas.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/intrinsic-function-reference-ref.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Las referencias llevan valores y establecen dependencias."
    }
  ]
});
