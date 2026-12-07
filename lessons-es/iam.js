/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("iam", {
  "t": "Identidad: usuarios, roles y políticas de IAM",
  "s": "La autenticación identifica al solicitante. La autorización decide qué puede hacer. Tras iniciar sesión puedes recibir AccessDenied.",
  "learn": [
    "Prefiere acceso temporal",
    "Los permisos controlan acciones",
    "Concede solo lo necesario"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Persona"
    ],
    "n1": [
      "Federación"
    ],
    "n2": [
      "Rol"
    ],
    "n3": [
      "Política de confianza"
    ],
    "n4": [
      "Permisos"
    ],
    "n5": [
      "Recurso"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Separa quién de qué",
      "title": "Separa quién de qué",
      "body": [
        "La autenticación identifica al solicitante. La autorización decide qué puede hacer. Tras iniciar sesión puedes recibir AccessDenied."
      ]
    },
    {
      "short": "Prefiere acceso temporal",
      "title": "Prefiere acceso temporal",
      "body": [
        "Usa federación para personas y roles para cargas de trabajo. Existen usuarios de IAM, pero este pipeline no necesita claves permanentes."
      ]
    },
    {
      "short": "La confianza controla quién asume",
      "title": "La confianza controla quién asume",
      "body": [
        "La política de confianza determina quién puede asumir el rol. Las condiciones de OIDC restringen repositorio y sujeto."
      ]
    },
    {
      "short": "Los permisos controlan acciones",
      "title": "Los permisos controlan acciones",
      "body": [
        "Una política permite acciones concretas sobre recursos concretos. Algunas acciones requieren un recurso comodín; revisa la referencia del servicio."
      ],
      "code": "Fragmento de permiso"
    },
    {
      "short": "Una denegación puede bloquear",
      "title": "Una denegación puede bloquear",
      "body": [
        "Una denegación explícita prevalece sobre un permiso. Las reglas de organización, límites y políticas de recursos también afectan. Revisa todo el contexto."
      ]
    },
    {
      "short": "Concede solo lo necesario",
      "title": "Concede solo lo necesario",
      "body": [
        "Concede al pipeline solo acceso al stack y publicación necesarios. Separa su rol del rol que usa CloudFormation para aprovisionar.",
        "Lee la <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "La confianza permite asumir un rol; los permisos limitan la sesión."
    }
  ]
});
