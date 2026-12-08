/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jenkins-fundamentals", {
  "t": "Jenkins: controlador, agentes y disparadores",
  "s": "Jenkins es un servidor de automatización que administras. El curso funciona sin él; el laboratorio opcional necesita otro servidor. Compara su mantenimiento con los servicios CI alojados.",
  "learn": [
    "El controlador coordina",
    "Los agentes ejecutan los pasos",
    "Sigue un build en cola"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Repositorio Git"
    ],
    "n1": [
      "Controlador"
    ],
    "n2": [
      "Cola"
    ],
    "n3": [
      "Agente"
    ],
    "n4": [
      "Espacio de trabajo"
    ],
    "n5": [
      "Complementos"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Elige el modelo de operación",
      "title": "Elige el modelo de operación",
      "body": [
        "Jenkins es un servidor de automatización que administras. El curso funciona sin él; el laboratorio opcional necesita otro servidor. Compara su mantenimiento con los servicios CI alojados."
      ]
    },
    {
      "short": "El controlador coordina",
      "title": "El controlador coordina",
      "body": [
        "El controlador guarda la configuración, planifica el trabajo y presenta resultados. Sigue las flechas del repositorio al controlador y a la cola."
      ]
    },
    {
      "short": "Un disparador solicita una ejecución",
      "title": "Un disparador solicita una ejecución",
      "body": [
        "Una acción manual, un webhook configurado o un sondeo puede solicitar un build. El webhook necesita un endpoint accesible e integración con el repositorio; el laboratorio local usa Build Now."
      ]
    },
    {
      "short": "Los agentes ejecutan los pasos",
      "title": "Los agentes ejecutan los pasos",
      "body": [
        "Un agente ofrece herramientas y puestos de ejecución. Una etiqueta selecciona los agentes aptos. Una ejecución en cola puede esperar un agente disponible, aunque su Jenkinsfile sea válido."
      ],
      "code": "Fragmento de selección del agente"
    },
    {
      "short": "El espacio de trabajo guarda archivos",
      "title": "El espacio de trabajo guarda archivos",
      "body": [
        "Checkout coloca la revisión elegida en el espacio de trabajo del agente. Otro agente no recibe esos archivos automáticamente. Transfiere salidas pequeñas con stash/unstash cuando haga falta."
      ]
    },
    {
      "short": "Los complementos amplían el servidor",
      "title": "Los complementos amplían el servidor",
      "body": [
        "Las funciones de Pipeline y control de versiones dependen de complementos instalados. Revisa dependencias y avisos de seguridad antes de añadir uno. Un Jenkinsfile no instala complementos."
      ]
    },
    {
      "short": "Separa los builds del controlador",
      "title": "Separa los builds del controlador",
      "body": [
        "Configura cero ejecutores en el nodo integrado y ejecuta los builds en agentes separados. Separa los agentes de despliegue confiables de los que ejecutan pull requests no confiables."
      ]
    },
    {
      "short": "Sigue un build en cola",
      "title": "Sigue un build en cola",
      "body": [
        "Si una ejecución se atasca, revisa disparador, motivo de espera, etiqueta solicitada, conexión del agente y herramientas. Prueba el ejercicio del agente Jenkins en Práctica.",
        "Lee la <a href=\"https://www.jenkins.io/doc/book/using/using-agents/\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 8 de diciembre de 2026.",
        "Continúa con <a href=\"#/practice/jenkins-agent\">Práctica Jenkins</a>, la <a href=\"#/cheatsheets/jenkins\">hoja de referencia</a> o el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">laboratorio local opcional</a>."
      ],
      "key": "El controlador planifica; los agentes aislados ejecutan el trabajo."
    }
  ]
});
