/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jenkinsfile", {
  "t": "Tu primer Jenkinsfile",
  "s": "Un Jenkinsfile usa un lenguaje Pipeline basado en Groovy, no YAML. Selecciona Pipeline from SCM y la ruta del Jenkinsfile para revisar también la automatización.",
  "learn": [
    "Lee la estructura externa",
    "Genera los archivos públicos",
    "Lee el ejemplo completo"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Checkout"
    ],
    "n1": [
      "Build"
    ],
    "n2": [
      "Pruebas"
    ],
    "n3": [
      "Archivo"
    ],
    "n4": [
      "Fallo"
    ],
    "n5": [
      "Limpieza"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Guarda el pipeline en Git",
      "title": "Guarda el pipeline en Git",
      "body": [
        "Un Jenkinsfile usa un lenguaje Pipeline basado en Groovy, no YAML. Selecciona Pipeline from SCM y la ruta del Jenkinsfile para revisar también la automatización."
      ]
    },
    {
      "short": "Lee la estructura externa",
      "title": "Lee la estructura externa",
      "body": [
        "Declarative Pipeline contiene un bloque pipeline, un agent y stages. El ejemplo supone un agente linux-node configurado con Git, Node 24 y Python 3."
      ],
      "code": "Estructura declarativa"
    },
    {
      "short": "Obtén la revisión revisada",
      "title": "Obtén la revisión revisada",
      "body": [
        "Usa checkout scm en un job conectado a SCM. Con skipDefaultCheckout(), el checkout explícito evita duplicar el trabajo."
      ],
      "code": "Etapa de checkout"
    },
    {
      "short": "Genera los archivos públicos",
      "title": "Genera los archivos públicos",
      "body": [
        "Las etapas se ejecutan en orden salvo que añadas ramas paralelas. Usa el build con lista permitida en lugar de archivar todo el repositorio."
      ],
      "code": "Etapa de build"
    },
    {
      "short": "Falla si fallan las comprobaciones",
      "title": "Falla si fallan las comprobaciones",
      "body": [
        "Una salida sh distinta de cero normalmente falla el paso e impide las etapas normales posteriores. No añadas || true a comprobaciones obligatorias: puede ocultar una prueba fallida."
      ],
      "code": "Etapa de pruebas"
    },
    {
      "short": "Archiva un build correcto",
      "title": "Archiva un build correcto",
      "body": [
        "Guarda la salida revisada para inspeccionarla. Fingerprinting registra identidades de archivos; no aprueba una versión ni la despliega."
      ],
      "code": "Etapa de archivo"
    },
    {
      "short": "Limpia también si hay fallos",
      "title": "Limpia también si hay fallos",
      "body": [
        "Usa post always para limpiar tras cualquier resultado. Archiva los diagnósticos necesarios antes de borrar archivos. deleteDir elimina el directorio actual del espacio de trabajo."
      ],
      "code": "Limpieza posterior"
    },
    {
      "short": "Lee el ejemplo completo",
      "title": "Lee el ejemplo completo",
      "body": [
        "El ejemplo se ejecutó en Jenkins 2.580.3 el 8 de diciembre de 2026: todas las etapas pasaron, se archivaron 118 archivos y se verificó la limpieza. Lee el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/docs/jenkins-validation.md\" target=\"_blank\" rel=\"noopener noreferrer\">informe de validación</a>. Repasa el pipeline con la hoja de referencia y Práctica.",
        "Lee la <a href=\"https://www.jenkins.io/doc/book/pipeline/jenkinsfile/\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 8 de diciembre de 2026.",
        "Continúa con <a href=\"#/practice/jenkins-cleanup\">Práctica Jenkins</a>, la <a href=\"#/cheatsheets/jenkins\">hoja de referencia</a> o el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">laboratorio local opcional</a>."
      ],
      "key": "Versiona el pipeline, detente ante fallos y archiva solo la salida generada."
    }
  ]
});
