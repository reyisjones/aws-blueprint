/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("jenkins-operations", {
  "t": "Operar Jenkins y un laboratorio local opcional",
  "s": "Operar Jenkins incluye acceso, capacidad, actualizaciones y recuperación. El curso estático no puede alojar un controlador Jenkins en GitHub Pages.",
  "learn": [
    "Aísla el controlador",
    "Respalda configuración y claves",
    "Detén y limpia de forma consciente"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "Controlador"
    ],
    "n1": [
      "Agentes"
    ],
    "n2": [
      "Actualizaciones"
    ],
    "n3": [
      "Respaldo"
    ],
    "n4": [
      "Prueba de restauración"
    ],
    "n5": [
      "Laboratorio local"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Asume el mantenimiento",
      "title": "Asume el mantenimiento",
      "body": [
        "Operar Jenkins incluye acceso, capacidad, actualizaciones y recuperación. El curso estático no puede alojar un controlador Jenkins en GitHub Pages."
      ]
    },
    {
      "short": "Aísla el controlador",
      "title": "Aísla el controlador",
      "body": [
        "Usa autenticación y acceso mínimo. Mantén cero ejecutores integrados y ejecuta en agentes. Evita montar el socket Docker del equipo en un controlador de aprendizaje."
      ]
    },
    {
      "short": "Revisa actualizaciones y complementos",
      "title": "Revisa actualizaciones y complementos",
      "body": [
        "Revisa avisos de seguridad de Jenkins LTS y complementos. Prueba actualizaciones y compatibilidad antes de cambiar el controlador operativo. Registra las versiones instaladas."
      ]
    },
    {
      "short": "Respalda configuración y claves",
      "title": "Respalda configuración y claves",
      "body": [
        "Planifica respaldos coherentes de JENKINS_HOME y protege por separado la clave del controlador. La imagen del contenedor no contiene tus jobs y ajustes activos. Restringe el acceso al respaldo."
      ]
    },
    {
      "short": "Demuestra la restauración",
      "title": "Demuestra la restauración",
      "body": [
        "Restaura en un controlador de prueba aislado. Comprueba configuración, complementos y descifrado sin permitir webhooks ni despliegues de producción. Documenta la recuperación."
      ]
    },
    {
      "short": "Inicia un controlador local",
      "title": "Inicia un controlador local",
      "body": [
        "Opcional: instala Docker primero. Esto limita Jenkins a localhost y conserva ajustes en un volumen. Descargar la imagen necesita internet, disco y memoria. Completa el asistente y añade otro agente."
      ],
      "code": "Controlador local opcional"
    },
    {
      "short": "Ejecuta e inspecciona un build local",
      "title": "Ejecuta e inspecciona un build local",
      "body": [
        "Abre localhost:8081, sigue samples/jenkins/README.md, conecta un agente linux-node y crea un job Pipeline from SCM. Inspecciona etapas, consola y archivos _site archivados."
      ]
    },
    {
      "short": "Detén y limpia de forma consciente",
      "title": "Detén y limpia de forma consciente",
      "body": [
        "Detén y elimina el contenedor al terminar. El volumen conserva ajustes; bórralo solo si deseas descartar el laboratorio. Práctica funciona sin servidor.",
        "Lee la <a href=\"https://www.jenkins.io/doc/book/system-administration/backing-up/\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 8 de diciembre de 2026.",
        "Continúa con <a href=\"#/practice/jenkins-agent\">Práctica Jenkins</a>, la <a href=\"#/cheatsheets/jenkins\">hoja de referencia</a> o el <a href=\"https://github.com/reyisjones/aws-blueprint/blob/main/samples/jenkins/README.md\" target=\"_blank\" rel=\"noopener noreferrer\">laboratorio local opcional</a>."
      ],
      "key": "Un controlador necesita agentes aislados y recuperación probada.",
      "code": "Detén el laboratorio opcional"
    }
  ]
});
