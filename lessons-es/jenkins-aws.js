/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jenkins-aws", {
  "t": "Jenkins con AWS: roles y publicación",
  "s": "Usa un agente confiable dedicado para escribir en AWS. Un build no confiable que ejecute comandos arbitrarios en él también puede usar sus permisos de nube.",
  "learn": [
    "Da identidad temporal al agente",
    "Verifica identidad antes de escribir",
    "Elige el destino de forma consciente"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Agente confiable"
    ],
    "n1": [
      "Rol IAM"
    ],
    "n2": [
      "Sesión STS"
    ],
    "n3": [
      "Artefacto generado"
    ],
    "n4": [
      "S3 privado"
    ],
    "n5": [
      "CloudFront"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Identifica el límite de confianza",
      "title": "Identifica el límite de confianza",
      "body": [
        "Usa un agente confiable dedicado para escribir en AWS. Un build no confiable que ejecute comandos arbitrarios en él también puede usar sus permisos de nube."
      ]
    },
    {
      "short": "Da identidad temporal al agente",
      "title": "Da identidad temporal al agente",
      "body": [
        "Un agente EC2 puede usar un perfil de instancia. Para otro rol de despliegue, configura role_arn y credential_source = Ec2InstanceMetadata en AWS CLI y autoriza sts:AssumeRole en permisos de origen y confianza de destino."
      ]
    },
    {
      "short": "No copies la configuración OIDC de GitHub",
      "title": "No copies la configuración OIDC de GitHub",
      "body": [
        "Jenkins no recibe automáticamente tokens de identidad de GitHub Actions. La federación externa necesita emisor, entrega de tokens y confianza IAM propios. Este ejemplo usa un rol EC2."
      ]
    },
    {
      "short": "Verifica identidad antes de escribir",
      "title": "Verifica identidad antes de escribir",
      "body": [
        "En un agente con AWS CLI y su rol configurado, comprueba cuenta y ARN activos. La automatización debe detenerse si la cuenta no coincide con el destino."
      ],
      "code": "Consulta la identidad del agente"
    },
    {
      "short": "Limita permisos al destino",
      "title": "Limita permisos al destino",
      "body": [
        "Concede solo las operaciones necesarias sobre bucket y distribución. Mantén bloqueado el acceso público S3; CloudFront lee el origen privado mediante su política. AWS puede generar cargos."
      ]
    },
    {
      "short": "Publica la salida revisada",
      "title": "Publica la salida revisada",
      "body": [
        "Tras las comprobaciones y aprobación, sube _site a un bucket existente autorizado. Este comando es un fragmento didáctico, no un despliegue completo de producción. No sincronices el repositorio."
      ],
      "code": "Fragmento de publicación"
    },
    {
      "short": "Actualiza y verifica la entrega",
      "title": "Actualiza y verifica la entrega",
      "body": [
        "Invalida las rutas modificadas en CloudFront si hace falta, espera y comprueba HTTPS. El flujo AWS completo del repositorio también revisa conjuntos de cambios de infraestructura."
      ],
      "code": "Fragmento de entrega"
    },
    {
      "short": "Elige el destino de forma consciente",
      "title": "Elige el destino de forma consciente",
      "body": [
        "El curso publicado usa GitHub Pages gratuito. Jenkins es otra plataforma de aprendizaje; leer las lecciones no crea recursos AWS ni modifica el flujo de publicación actual.",
        "Lee la <a href=\"https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-role.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 8 de diciembre de 2026.",
        "Continúa con <a href=\"#/practice/jenkins-identity\">Práctica Jenkins</a>, la <a href=\"#/cheatsheets/jenkins\">hoja de referencia</a> o el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">laboratorio local opcional</a>."
      ],
      "key": "Usa identidad temporal en un agente confiable con permisos limitados."
    }
  ]
});
