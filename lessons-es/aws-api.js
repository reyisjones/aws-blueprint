/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("aws-api", {
  "t": "Cómo funcionan la API de AWS y CloudFormation",
  "s": "La consola llama a APIs de servicios. La CLI y los SDK también envían solicitudes. AWS tiene APIs por servicio; no hay un equivalente único de Azure Resource Manager que puedas renombrar.",
  "learn": [
    "Identifica al solicitante",
    "Deja que CloudFormation coordine",
    "Usa un punto de revisión"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Consola"
    ],
    "n1": [
      "AWS CLI"
    ],
    "n2": [
      "API del servicio"
    ],
    "n3": [
      "Comprobación IAM"
    ],
    "n4": [
      "CloudFormation"
    ],
    "n5": [
      "Recursos"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Un clic se vuelve una solicitud",
      "title": "Un clic se vuelve una solicitud",
      "body": [
        "La consola llama a APIs de servicios. La CLI y los SDK también envían solicitudes. AWS tiene APIs por servicio; no hay un equivalente único de Azure Resource Manager que puedas renombrar."
      ]
    },
    {
      "short": "Identifica al solicitante",
      "title": "Identifica al solicitante",
      "body": [
        "Las solicitudes usan una identidad. AWS evalúa las políticas correspondientes. Iniciar sesión no concede por sí solo permiso para crear recursos."
      ]
    },
    {
      "short": "Describe el stack deseado",
      "title": "Describe el stack deseado",
      "body": [
        "Una plantilla de CloudFormation describe recursos y propiedades. Un stack es una instancia administrada de esa plantilla en una cuenta y región."
      ]
    },
    {
      "short": "Deja que CloudFormation coordine",
      "title": "Deja que CloudFormation coordine",
      "body": [
        "CloudFormation aprovisiona recursos mediante APIs. Las referencias le indican dependencias. Los recursos independientes pueden crearse en paralelo."
      ]
    },
    {
      "short": "Lee los eventos si falla",
      "title": "Lee los eventos si falla",
      "body": [
        "Una solicitud aceptada no es un despliegue terminado. Lee los eventos del recurso que falló y su motivo. La reversión puede deshacer trabajo iniciado."
      ],
      "code": "Eventos del stack"
    },
    {
      "short": "Usa un punto de revisión",
      "title": "Usa un punto de revisión",
      "body": [
        "Crea un conjunto de cambios, revísalo y ejecútalo. Guarda las plantillas en Git. Las siguientes lecciones conectan esa revisión con la aprobación del pipeline.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "CloudFormation coordina APIs; no sustituye IAM."
    }
  ]
});
