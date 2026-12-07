/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("read-graph", {
  "t": "Lee un grafo de pipeline",
  "s": "Las raíces no tienen predecesores. Comprueba qué puede iniciar de inmediato. Un despliegue raíz puede señalar una dependencia perdida.",
  "learn": [
    "Sigue flechas salientes",
    "Aprobar implica espera",
    "Lee los límites del simulador"
  ],
  "legend": [
    "dependencias de jobs"
  ],
  "nodes": {
    "n0": [
      "Compilar"
    ],
    "n1": [
      "Lint"
    ],
    "n2": [
      "Probar"
    ],
    "n3": [
      "Aprobación"
    ],
    "n4": [
      "Desplegar"
    ],
    "n5": [
      "Verificar"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Empieza en las raíces",
      "title": "Empieza en las raíces",
      "body": [
        "Las raíces no tienen predecesores. Comprueba qué puede iniciar de inmediato. Un despliegue raíz puede señalar una dependencia perdida."
      ]
    },
    {
      "short": "Sigue flechas salientes",
      "title": "Sigue flechas salientes",
      "body": [
        "Sigue un job hacia el trabajo que habilita. Si dos pruebas solo necesitan build, ninguna debe esperar a la otra."
      ]
    },
    {
      "short": "Revisa la unión",
      "title": "Revisa la unión",
      "body": [
        "Un despliegue que necesita lint y test debe tener ambas relaciones de entrada. Una flecha perdida puede saltar una comprobación."
      ]
    },
    {
      "short": "Aprobar implica espera",
      "title": "Aprobar implica espera",
      "body": [
        "Una aprobación pausa trabajo listo hasta recibir respuesta. Rechazarla debe detener la ruta de publicación dependiente."
      ]
    },
    {
      "short": "Busca el primer job rojo",
      "title": "Busca el primer job rojo",
      "body": [
        "Los jobs grises pueden omitirse porque falló un requisito. Empieza por el fallo que causó esas omisiones."
      ]
    },
    {
      "short": "Lee los límites del simulador",
      "title": "Lee los límites del simulador",
      "body": [
        "El Playground simula orden, no ejecución real. Condiciones, inclusiones, ciclo del servicio y revisores pueden cambiar una ejecución real.",
        "Lee la <a href=\"https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Busca el primer fallo antes de investigar omisiones posteriores."
    }
  ]
});
