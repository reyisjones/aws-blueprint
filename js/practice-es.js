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
