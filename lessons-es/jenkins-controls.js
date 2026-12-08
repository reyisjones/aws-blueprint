/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jenkins-controls", {
  "t": "Jenkins: trabajo paralelo, aprobaciones y limpieza",
  "s": "Dos comprobaciones independientes pueden compartir una etapa parallel. La etapa posterior espera a que termine; el trabajo paralelo necesita capacidad suficiente en los agentes.",
  "learn": [
    "Separa las comprobaciones independientes",
    "Filtra la rama deseada",
    "Depura la primera rama fallida"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Checkout"
    ],
    "n1": [
      "Análisis"
    ],
    "n2": [
      "Pruebas"
    ],
    "n3": [
      "Aprobar"
    ],
    "n4": [
      "Desplegar"
    ],
    "n5": [
      "Limpieza"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Separa orden y concurrencia",
      "title": "Separa orden y concurrencia",
      "body": [
        "Dos comprobaciones independientes pueden compartir una etapa parallel. La etapa posterior espera a que termine; el trabajo paralelo necesita capacidad suficiente en los agentes."
      ]
    },
    {
      "short": "Separa las comprobaciones independientes",
      "title": "Separa las comprobaciones independientes",
      "body": [
        "Aquí Lint y Test pueden coincidir. Sus comandos leen archivos fuente y no escriben en el mismo directorio de salida."
      ],
      "code": "Fragmento de comprobaciones paralelas"
    },
    {
      "short": "Espera antes de publicar",
      "title": "Espera antes de publicar",
      "body": [
        "Mantén el despliegue fuera del bloque parallel. Colocar Deploy junto a Test los hace concurrentes y permite publicar antes de conocer los resultados."
      ]
    },
    {
      "short": "Filtra la rama deseada",
      "title": "Filtra la rama deseada",
      "body": [
        "En un Multibranch Pipeline, when { branch main } limita una etapa de publicación. Es un filtro útil; protege también la rama y la configuración del job."
      ],
      "code": "Fragmento de condición de rama"
    },
    {
      "short": "Espera a un revisor autorizado",
      "title": "Espera a un revisor autorizado",
      "body": [
        "Usa la directiva input de etapa y restringe submitter para aprobar producción. Los administradores de Jenkins aún pueden responder; configura también los permisos del job."
      ],
      "code": "Fragmento de aprobación"
    },
    {
      "short": "No ocupes un agente mientras esperas",
      "title": "No ocupes un agente mientras esperas",
      "body": [
        "Para agentes de despliegue escasos, usa agent none global y agentes por etapa. El input de etapa se procesa antes de asignar ese agente; un agente global seguiría ocupado."
      ]
    },
    {
      "short": "Gestiona el final de forma explícita",
      "title": "Gestiona el final de forma explícita",
      "body": [
        "post always se ejecuta tras éxito, fallo o cancelación. Publica solo desde la ruta normal con aprobación. Una notificación de éxito no sustituye comprobar el sitio publicado."
      ]
    },
    {
      "short": "Depura la primera rama fallida",
      "title": "Depura la primera rama fallida",
      "body": [
        "Investiga la comprobación fallida antes del despliegue omitido. El ejercicio de paralelismo Jenkins te pide colocar la publicación después de la unión.",
        "Lee la <a href=\"https://www.jenkins.io/doc/book/pipeline/syntax/\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 8 de diciembre de 2026.",
        "Continúa con <a href=\"#/practice/jenkins-parallel\">Práctica Jenkins</a>, la <a href=\"#/cheatsheets/jenkins\">hoja de referencia</a> o el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">laboratorio local opcional</a>."
      ],
      "key": "Las comprobaciones paralelas deben terminar antes del despliegue aprobado."
    }
  ]
});
