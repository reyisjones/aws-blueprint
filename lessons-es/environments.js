/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("environments", {
  "t": "Desarrollo, pruebas y producción con varias cuentas",
  "s": "Cuentas distintas aportan límites fuertes entre desarrollo y producción. Identifica propietario y propósito de cada cuenta.",
  "learn": [
    "Promueve la misma versión",
    "Aprueba el cambio de producción",
    "Conserva evidencia al promover"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Commit de Git"
    ],
    "n1": [
      "Cuenta dev"
    ],
    "n2": [
      "Cuenta test"
    ],
    "n3": [
      "Aprobación"
    ],
    "n4": [
      "Cuenta prod"
    ],
    "n5": [
      "Auditoría"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Separa entornos deliberadamente",
      "title": "Separa entornos deliberadamente",
      "body": [
        "Cuentas distintas aportan límites fuertes entre desarrollo y producción. Identifica propietario y propósito de cada cuenta."
      ]
    },
    {
      "short": "Promueve la misma versión",
      "title": "Promueve la misma versión",
      "body": [
        "Compila una vez y promueve un artefacto revisado. Usa entradas de configuración para diferencias en vez de reconstruir contenido desconocido."
      ]
    },
    {
      "short": "Usa un rol por destino",
      "title": "Usa un rol por destino",
      "body": [
        "Cada cuenta debe tener un rol de despliegue restringido. El flujo de desarrollo no debe recibir acceso automático a producción."
      ]
    },
    {
      "short": "Aprueba el cambio de producción",
      "title": "Aprueba el cambio de producción",
      "body": [
        "Revisa cuenta destino y vista previa juntas. Configura revisores y restricciones antes de emitir una sesión de producción."
      ]
    },
    {
      "short": "Las reglas complementan IAM",
      "title": "Las reglas complementan IAM",
      "body": [
        "Las políticas de Organizations restringen cuentas miembro. IAM aún debe permitir el despliegue. Las reglas no sustituyen el diseño de roles."
      ]
    },
    {
      "short": "Conserva evidencia al promover",
      "title": "Conserva evidencia al promover",
      "body": [
        "Registra commit, hashes, revisor y resultado en cada destino. El éxito en desarrollo es evidencia, no garantía sobre producción.",
        "Lee la <a href=\"https://docs.aws.amazon.com/organizations/latest/userguide/orgs_getting-started_concepts.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Promueve una versión revisada entre cuentas con alcances separados."
    }
  ]
});
