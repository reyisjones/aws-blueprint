/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("site-deployment", {
  "t": "Cómo se despliega este sitio",
  "s": "El repositorio contiene .github/workflows/deploy.yml. Esta lección describe su implementación. La primera ejecución en AWS espera preparación del propietario; no afirmamos un resultado en producción.",
  "learn": [
    "Valida antes de acceder a AWS",
    "La aprobación protege producción",
    "Verifica antes de declararlo publicado"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Validar"
    ],
    "n1": [
      "Revisar"
    ],
    "n2": [
      "Artefacto revisado"
    ],
    "n3": [
      "Aprobar"
    ],
    "n4": [
      "Ejecutar y subir"
    ],
    "n5": [
      "Prueba rápida"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Lee el flujo real",
      "title": "Lee el flujo real",
      "body": [
        "El repositorio contiene .github/workflows/deploy.yml. Esta lección describe su implementación. La primera ejecución en AWS espera preparación del propietario; no afirmamos un resultado en producción."
      ]
    },
    {
      "short": "Valida antes de acceder a AWS",
      "title": "Valida antes de acceder a AWS",
      "body": [
        "El job comprueba contenido, traducciones, grafos, contraste y CloudFormation. Validar una solicitud de cambios no recibe sesión de despliegue."
      ]
    },
    {
      "short": "Guarda lo que se revisa",
      "title": "Guarda lo que se revisa",
      "body": [
        "El job guarda hashes de _site/, cuenta, commit y ARN del conjunto de cambios. GitHub lo almacena como deployment-review."
      ]
    },
    {
      "short": "La aprobación protege producción",
      "title": "La aprobación protege producción",
      "body": [
        "production requiere un revisor configurado. La confianza acepta solo este entorno del repositorio. La guía incluye ambas configuraciones."
      ]
    },
    {
      "short": "Usa las entradas revisadas",
      "title": "Usa las entradas revisadas",
      "body": [
        "El job descarga el artefacto, verifica manifiesto, ejecuta el conjunto guardado y publica esos archivos. Sin cambios de infraestructura aún puede publicar contenido."
      ]
    },
    {
      "short": "Verifica antes de declararlo publicado",
      "title": "Verifica antes de declararlo publicado",
      "body": [
        "La prueba comprueba título, archivos y cabeceras por HTTPS. Consulta docs/aws-setup.md para preparación y docs/deployment.md para ejecución y recuperación.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "El pipeline está implementado; su aceptación en vivo espera la preparación del propietario."
    }
  ]
});
