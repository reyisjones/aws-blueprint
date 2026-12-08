/* Spanish Practice overlay; YAML is shared unchanged. */
AWSL.es.practice = {
  "gh-wait": {
    "title": "Haz que deploy espere",
    "task": "<code>deploy</code> empieza al mismo tiempo que <code>build</code>, así que puede publicar código que nunca se probó. Haz que espere a <code>test</code>.",
    "goals": [
      "<code>deploy</code> corre después de <code>test</code>",
      "<code>test</code> sigue corriendo después de <code>build</code>",
      "Sin errores ni advertencias"
    ],
    "hint": "Añade <code>needs: test</code> al job <code>deploy</code>, con la misma sangría que <code>runs-on</code>."
  },
  "gh-name": {
    "title": "Usa el id del job",
    "task": "El grafo muestra un job fantasma en rojo. <code>test</code> apunta al nombre visible del job en lugar de a su id, así que GitHub no lo encuentra.",
    "goals": [
      "Sin errores",
      "<code>test</code> corre después de <code>build</code>",
      "<code>deploy</code> corre después de <code>test</code>"
    ],
    "hint": "<code>needs</code> usa la clave que está bajo <code>jobs:</code> (aquí <code>build</code>), no el <code>name:</code> que se ve en GitHub."
  },
  "gh-cycle": {
    "title": "Rompe el ciclo",
    "task": "Alguien añadió un <code>needs</code> a <code>build</code>. Ahora tres jobs se esperan entre sí y la ejecución nunca empieza. Quita el ciclo.",
    "goals": [
      "Sin ciclo y sin errores",
      "<code>deploy</code> sigue corriendo después de <code>build</code>",
      "Conserva los 3 jobs"
    ],
    "hint": "El primer job de un pipeline no debería tener <code>needs</code>. Borra la línea de <code>build</code> que apunta a <code>deploy</code>."
  },
  "gh-parallel": {
    "title": "Corre las comprobaciones en paralelo",
    "task": "<code>lint</code> y <code>test</code> no dependen uno del otro, pero corren uno detrás del otro. Haz que ambos empiecen justo después de <code>build</code> y que <code>deploy</code> espere a los dos.",
    "goals": [
      "<code>lint</code> y <code>test</code> corren en paralelo",
      "<code>deploy</code> espera a <code>lint</code>",
      "<code>deploy</code> espera a <code>test</code>",
      "Sin errores ni advertencias"
    ],
    "hint": "Las dos comprobaciones solo necesitan <code>build</code>. <code>needs</code> puede ser una lista: <code>needs: [lint, test]</code>."
  },
  "gl-stage": {
    "title": "Declara el stage que falta",
    "task": "GitLab rechaza este archivo: el job <code>smoke</code> usa un stage que no está en la lista <code>stages:</code>.",
    "goals": [
      "Sin errores ni advertencias",
      "<code>smoke</code> corre después de <code>deploy</code>"
    ],
    "hint": "Añade <code>verify</code> al final de la lista <code>stages:</code>. El orden de esa lista es el orden en que corren los stages."
  },
  "gl-needs": {
    "title": "Empieza las pruebas antes con needs",
    "task": "Por defecto un job de GitLab espera a <i>todos</i> los jobs del stage anterior, así que <code>test-api</code> espera al lento <code>build-web</code>. Haz que cada prueba empiece en cuanto termine su propio build.",
    "goals": [
      "<code>test-api</code> solo espera a <code>build-api</code>",
      "<code>test-web</code> solo espera a <code>build-web</code>",
      "<code>deploy</code> sigue esperando a las dos pruebas",
      "Sin errores ni advertencias"
    ],
    "hint": "Añade <code>needs: [build-api]</code> a <code>test-api</code> y <code>needs: [build-web]</code> a <code>test-web</code>. No toques <code>deploy</code>: sin <code>needs</code> espera a todo el stage de pruebas."
  },
  "cp-order": {
    "title": "Ejecuta después de aprobar",
    "task": "Execute comparte grupo con la aprobación. Ponlo en un runOrder posterior.",
    "hint": "Revisa actionTypeId.category, provider y runOrder. Un orden superior espera a todo el grupo anterior.",
    "goals": [
      "Execute espera a Approve",
      "Sin errores ni advertencias"
    ]
  },
  "cp-parallel": {
    "title": "Ejecuta ambas pruebas juntas",
    "task": "Lint y Test son independientes. Ponlos en el mismo grupo antes de ejecutar.",
    "hint": "Revisa actionTypeId.category, provider y runOrder. Un orden superior espera a todo el grupo anterior.",
    "goals": [
      "Lint y Test pueden coincidir",
      "Execute espera a Lint",
      "Execute espera a Test",
      "Sin errores ni advertencias"
    ]
  },
  "cp-gate": {
    "title": "Haz manual la aprobación",
    "task": "Approve se configuró como compilación. Restablece una acción Manual de Approval.",
    "hint": "Revisa actionTypeId.category, provider y runOrder. Un orden superior espera a todo el grupo anterior.",
    "goals": [
      "Approve es una aprobación",
      "Sin errores ni advertencias"
    ]
  },
  "gl-gate": {
    "title": "Bloquea la publicación para aprobar",
    "task": "Añade un job manual bloqueante antes de publicar.",
    "hint": "Añade when: manual y allow_failure: false a deploy.",
    "goals": [
      "deploy es una aprobación manual",
      "deploy espera a test",
      "Sin errores ni advertencias"
    ]
  }
};

/* Generated Jenkins decision exercises */
Object.assign(AWSL.es.practice, {
  "jenkins-agent": {
    "title": "Encuentra el agente que falta",
    "task": "El build permanece en cola: ningún agente conectado tiene la etiqueta solicitada. Elige una solución que mantenga los builds fuera del controlador.",
    "hint": "Compara la etiqueta solicitada con las etiquetas y el estado de conexión de tus agentes.",
    "goals": [
      "Elige una corrección que resuelva la causa."
    ],
    "choices": [
      {
        "label": "Añade ejecutores al controlador.",
        "feedback": "La etiqueta sigue sin coincidir y los builds compartirían el sistema de archivos del controlador."
      },
      {
        "label": "Conecta un agente separado con la etiqueta y herramientas necesarias.",
        "feedback": "Un agente linux-node conectado con un ejecutor disponible puede aceptar el trabajo."
      },
      {
        "label": "Aumenta el tiempo de espera.",
        "feedback": "Esperar más no crea un agente compatible."
      }
    ]
  },
  "jenkins-parallel": {
    "title": "Espera las comprobaciones antes de publicar",
    "task": "Deploy está en el mismo bloque parallel que Test. La publicación puede empezar antes de terminar las pruebas. ¿Dónde debe ir?",
    "hint": "Las etapas hermanas dentro de parallel pueden coincidir; una etapa posterior al bloque espera a que termine.",
    "goals": [
      "Elige una corrección que resuelva la causa."
    ],
    "choices": [
      {
        "label": "Renombra Deploy a Release.",
        "feedback": "Los nombres no cambian la ejecución paralela."
      },
      {
        "label": "Añade una pausa antes de desplegar.",
        "feedback": "Una pausa no es una dependencia; las pruebas pueden tardar más o fallar."
      },
      {
        "label": "Coloca Deploy después de Checks y exige aprobación.",
        "feedback": "La etapa paralela termina antes de iniciar la publicación con aprobación."
      }
    ]
  },
  "jenkins-cleanup": {
    "title": "Limpia tras una prueba fallida",
    "task": "La prueba falla y se omite la etapa Cleanup posterior; quedan archivos. Elige el manejo correcto al finalizar.",
    "hint": "Una etapa normal depende del éxito anterior. Una condición post puede cubrir también el fallo.",
    "goals": [
      "Elige una corrección que resuelva la causa."
    ],
    "choices": [
      {
        "label": "Coloca deleteDir en post always.",
        "feedback": "Con un espacio de trabajo asignado, always limpia tras éxito, fallo o cancelación. Archiva primero los diagnósticos."
      },
      {
        "label": "Añade || true a la prueba.",
        "feedback": "Eso oculta el fallo obligatorio y puede permitir una publicación inválida."
      },
      {
        "label": "Usa post success para limpiar.",
        "feedback": "success no cubre la prueba fallida de este caso."
      }
    ]
  },
  "jenkins-identity": {
    "title": "Da identidad al agente AWS",
    "task": "Un agente EC2 no encuentra credenciales AWS. El equipo propone copiar la configuración OIDC de GitHub Actions a Jenkins. Elige la preparación admitida por este laboratorio.",
    "hint": "El solicitante es una carga EC2. No recibe automáticamente un token de GitHub.",
    "goals": [
      "Elige una corrección que resuelva la causa."
    ],
    "choices": [
      {
        "label": "Guarda claves AWS en Jenkinsfile.",
        "feedback": "El historial del repositorio expondría credenciales permanentes."
      },
      {
        "label": "Usa un perfil de instancia EC2 y un perfil de rol autorizado.",
        "feedback": "La CLI obtiene credenciales temporales de metadatos y asume el rol autorizado. Limita el acceso a builds confiables."
      },
      {
        "label": "Añade id-token: write de GitHub a Jenkinsfile.",
        "feedback": "Esa sintaxis es de GitHub; no emite un token para Jenkins."
      }
    ]
  }
});
