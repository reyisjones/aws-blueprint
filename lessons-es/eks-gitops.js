/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("eks-gitops", {
  "t": "Contenedores en EKS: Helm, Kustomize y GitOps con Argo CD",
  "s": "EKS ejecuta cargas de Kubernetes. Esta lección es una introducción, no un laboratorio gratuito. No necesitas aprovisionar EKS para terminar.",
  "learn": [
    "Crea y publica una imagen",
    "Kustomize aplica ajustes",
    "Separa infraestructura y aplicaciones"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Imagen"
    ],
    "n1": [
      "Registro"
    ],
    "n2": [
      "Config en Git"
    ],
    "n3": [
      "Helm / Kustomize"
    ],
    "n4": [
      "Argo CD"
    ],
    "n5": [
      "EKS"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Esta es una ruta avanzada",
      "title": "Esta es una ruta avanzada",
      "body": [
        "EKS ejecuta cargas de Kubernetes. Esta lección es una introducción, no un laboratorio gratuito. No necesitas aprovisionar EKS para terminar."
      ]
    },
    {
      "short": "Crea y publica una imagen",
      "title": "Crea y publica una imagen",
      "body": [
        "CI crea la imagen y la publica en un registro. Prefiere una referencia inmutable al promover la misma versión."
      ]
    },
    {
      "short": "Helm genera plantillas empaquetadas",
      "title": "Helm genera plantillas empaquetadas",
      "body": [
        "Un chart empaqueta manifiestos y valores de Kubernetes. Revisa el resultado antes de aplicarlo al clúster."
      ]
    },
    {
      "short": "Kustomize aplica ajustes",
      "title": "Kustomize aplica ajustes",
      "body": [
        "Kustomize compone recursos y parches sin lenguaje de plantillas de charts. Los ajustes por entorno muestran diferencias deliberadas."
      ],
      "code": "Genera un ajuste local"
    },
    {
      "short": "Argo CD reconcilia estado",
      "title": "Argo CD reconcilia estado",
      "body": [
        "Argo CD compara configuración de Git con estado del clúster y puede sincronizarlos. Decide aprobaciones, eliminación y corrección de cambios."
      ]
    },
    {
      "short": "Separa infraestructura y aplicaciones",
      "title": "Separa infraestructura y aplicaciones",
      "body": [
        "Aprovisionar clúster y reconciliar aplicaciones son ciclos distintos. Planifica acceso, actualizaciones, red y costos antes de ejecutarlo.",
        "Lee la <a href=\"https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Aprovisionar el clúster y reconciliar aplicaciones son ciclos distintos."
    }
  ]
});
