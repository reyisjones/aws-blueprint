/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("oidc", {
  "t": "Inicia sesión en AWS con OIDC",
  "s": "El flujo solicita un token de identidad temporal. Lo intercambia por una sesión de rol de AWS en vez de guardar una clave.",
  "learn": [
    "Crea el proveedor una vez",
    "Un entorno cambia el sujeto",
    "Depura identidad antes de recursos"
  ],
  "legend": [
    "secuencia de lectura"
  ],
  "nodes": {
    "n0": [
      "Flujo"
    ],
    "n1": [
      "Token OIDC"
    ],
    "n2": [
      "Proveedor IAM"
    ],
    "n3": [
      "Confianza"
    ],
    "n4": [
      "Sesión STS"
    ],
    "n5": [
      "Acción AWS"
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
      "short": "Elimina la clave guardada",
      "title": "Elimina la clave guardada",
      "body": [
        "El flujo solicita un token de identidad temporal. Lo intercambia por una sesión de rol de AWS en vez de guardar una clave."
      ]
    },
    {
      "short": "Crea el proveedor una vez",
      "title": "Crea el proveedor una vez",
      "body": [
        "El propietario registra el proveedor OIDC de GitHub en IAM. En este ejemplo de AWS comercial el audience es sts.amazonaws.com."
      ]
    },
    {
      "short": "Restringe el sujeto",
      "title": "Restringe el sujeto",
      "body": [
        "La política restringe repositorio y sujeto de rama o entorno. Nunca confíes en todos los repositorios con un comodín sin restricciones."
      ]
    },
    {
      "short": "Un entorno cambia el sujeto",
      "title": "Un entorno cambia el sujeto",
      "body": [
        "Un job con production tiene un sujeto de entorno. Hazlo coincidir y protege production con revisores y ramas permitidas."
      ],
      "code": "Sujeto de producción esperado"
    },
    {
      "short": "Permite emitir el token",
      "title": "Permite emitir el token",
      "body": [
        "El job necesita id-token: write para pedir el token. Los permisos de AWS vienen de IAM, no de ese permiso de GitHub."
      ],
      "code": "Permisos del job"
    },
    {
      "short": "Depura identidad antes de recursos",
      "title": "Depura identidad antes de recursos",
      "body": [
        "Si falla federación compara issuer, audience y subject. Si llega AccessDenied después de entrar, revisa permisos y alcance.",
        "Lee la <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "La identidad temporal aún necesita confianza y permisos restringidos."
    }
  ]
});
