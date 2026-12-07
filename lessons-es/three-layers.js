/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("three-layers", {
  "t": "El patrón de tres capas",
  "s": "El YAML elige eventos, jobs, permisos y aprobaciones. Evita esconder toda la implementación del despliegue allí.",
  "learn": [
    "Pon operaciones en un script",
    "Valida el destino al entrar",
    "Cambia una capa a la vez"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "YAML de GitHub"
    ],
    "n1": [
      "YAML de GitLab"
    ],
    "n2": [
      "deploy.sh"
    ],
    "n3": [
      "site.yaml"
    ],
    "n4": [
      "APIs de AWS"
    ],
    "n5": [
      "Registros"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Mantén legible la orquestación",
      "title": "Mantén legible la orquestación",
      "body": [
        "El YAML elige eventos, jobs, permisos y aprobaciones. Evita esconder toda la implementación del despliegue allí."
      ]
    },
    {
      "short": "Pon operaciones en un script",
      "title": "Pon operaciones en un script",
      "body": [
        "samples/scripts/deploy.sh ofrece preview, execute y publish. Distintas plataformas pueden llamar a la misma interfaz."
      ],
      "code": "Interfaz compartida de despliegue"
    },
    {
      "short": "Mantén recursos en IaC",
      "title": "Mantén recursos en IaC",
      "body": [
        "samples/infra/site.yaml define recursos. El script la envía; no recrea cada recurso con comandos separados."
      ]
    },
    {
      "short": "Valida el destino al entrar",
      "title": "Valida el destino al entrar",
      "body": [
        "El script comprueba EXPECTED_ACCOUNT_ID y AWS_REGION. Se detiene si la cuenta activa no coincide."
      ]
    },
    {
      "short": "Devuelve evidencia útil",
      "title": "Devuelve evidencia útil",
      "body": [
        "La revisión guarda datos para máquinas y un resumen para personas. La ejecución comprueba hashes antes de usar el artefacto."
      ]
    },
    {
      "short": "Cambia una capa a la vez",
      "title": "Cambia una capa a la vez",
      "body": [
        "Un evento incorrecto pertenece al YAML. Una espera incorrecta al script. Una propiedad incorrecta a la plantilla. Sigue la primera capa que falla.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Distingue orquestación, operaciones y declaración de recursos."
    }
  ]
});
