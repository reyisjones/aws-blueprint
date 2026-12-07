/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("static-website", {
  "t": "Anatomía de un sitio estático",
  "s": "Un sitio estático contiene HTML, CSS, JavaScript y archivos. Este curso no necesita un servidor de aplicación. El ejemplo guarda los archivos publicados en S3.",
  "learn": [
    "El navegador visita CloudFront",
    "Un dominio es opcional",
    "Usa el ejemplo y limpia"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Navegador"
    ],
    "n1": [
      "Route 53"
    ],
    "n2": [
      "CloudFront"
    ],
    "n3": [
      "OAC"
    ],
    "n4": [
      "S3 privado"
    ],
    "n5": [
      "ACM"
    ]
  },
  "edges": {
    "e0": "consulta DNS",
    "e1": "HTTPS",
    "e2": "lectura firmada",
    "e3": "firma solicitudes",
    "e4": "certificado"
  },
  "steps": [
    {
      "short": "Empieza con archivos",
      "title": "Empieza con archivos",
      "body": [
        "Un sitio estático contiene HTML, CSS, JavaScript y archivos. Este curso no necesita un servidor de aplicación. El ejemplo guarda los archivos publicados en S3."
      ]
    },
    {
      "short": "El navegador visita CloudFront",
      "title": "El navegador visita CloudFront",
      "body": [
        "CloudFront ofrece la dirección HTTPS pública y almacena archivos en caché. Si no tiene un archivo lo solicita al origen REST de S3. No uses el endpoint web de S3 con OAC."
      ]
    },
    {
      "short": "Mantén privado el bucket",
      "title": "Mantén privado el bucket",
      "body": [
        "Bloquea el acceso público al bucket. El control de acceso al origen firma las solicitudes de CloudFront. La política permite lecturas desde esta distribución, no desde cualquier visitante."
      ]
    },
    {
      "short": "Un dominio es opcional",
      "title": "Un dominio es opcional",
      "body": [
        "Empieza con el nombre de CloudFront. Para un dominio propio, adjunta un certificado de ACM de us-east-1 y apunta el DNS a la distribución. Route 53 puede administrar ese DNS."
      ]
    },
    {
      "short": "Configura cabeceras de seguridad",
      "title": "Configura cabeceras de seguridad",
      "body": [
        "Una política de cabeceras añade CSP y otras protecciones en CloudFront. El HTML local también incluye una CSP para abrirlo desde disco."
      ]
    },
    {
      "short": "Publica solo el sitio generado",
      "title": "Publica solo el sitio generado",
      "body": [
        "La lista permitida del proceso genera _site/. Sincroniza esa salida e invalida el contenido en caché. Nunca subas el repositorio, archivos de estado ni credenciales."
      ],
      "code": "Genera el sitio local"
    },
    {
      "short": "Depura la ruta",
      "title": "Depura la ruta",
      "body": [
        "Ante un 403, revisa origen, política del bucket y ARN de distribución. Si ves contenido viejo, compara archivo y caché. Busca el primer salto que falla."
      ]
    },
    {
      "short": "Usa el ejemplo y limpia",
      "title": "Usa el ejemplo y limpia",
      "body": [
        "Los tres ejemplos de IaC describen esta arquitectura. Lee sus costos antes de desplegar. Sigue las instrucciones de eliminación al terminar.",
        "Lee la <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "El sitio es público por CloudFront y su origen S3 permanece privado."
    }
  ]
});
