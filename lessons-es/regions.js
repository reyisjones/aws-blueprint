/* Spanish text only. Code is inherited unchanged. */
AWSL.registerLessonEs("regions", {
  "t": "Regiones y zonas de disponibilidad",
  "s": "Una región es un área geográfica. Elígela según tus usuarios, requisitos y servicios disponibles. No supongas que todos los servicios están en todas partes.",
  "learn": [
    "Las zonas aíslan fallos",
    "Regional no significa global",
    "Ajusta la resiliencia"
  ],
  "legend": [
    "relaciones"
  ],
  "nodes": {
    "n0": [
      "AWS"
    ],
    "n1": [
      "Región A"
    ],
    "n2": [
      "Zona 1"
    ],
    "n3": [
      "Zona 2"
    ],
    "n4": [
      "Región B"
    ],
    "n5": [
      "Recuperación"
    ]
  },
  "edges": {},
  "steps": [
    {
      "short": "Elige una ubicación",
      "title": "Elige una ubicación",
      "body": [
        "Una región es un área geográfica. Elígela según tus usuarios, requisitos y servicios disponibles. No supongas que todos los servicios están en todas partes."
      ]
    },
    {
      "short": "Las zonas aíslan fallos",
      "title": "Las zonas aíslan fallos",
      "body": [
        "Las zonas de disponibilidad son ubicaciones aisladas dentro de una región. Cada una tiene uno o más centros de datos. Una zona no es lo mismo que una región."
      ]
    },
    {
      "short": "Una zona puede fallar",
      "title": "Una zona puede fallar",
      "body": [
        "Dos servidores en una zona pueden fallar juntos. Distribuir réplicas entre zonas reduce ese riesgo. La aplicación aún necesita enrutamiento y réplicas sanas."
      ]
    },
    {
      "short": "Regional no significa global",
      "title": "Regional no significa global",
      "body": [
        "Los recursos regionales no aparecen automáticamente en otra región. La replicación y la recuperación necesitan diseño y configuración específicos."
      ]
    },
    {
      "short": "Selecciona la región en las herramientas",
      "title": "Selecciona la región en las herramientas",
      "body": [
        "La región de la CLI cambia el destino de una solicitud regional. Usa una región explícita para reproducir despliegues. Comprueba la cuenta por separado."
      ],
      "code": "Región configurada"
    },
    {
      "short": "Ajusta la resiliencia",
      "title": "Ajusta la resiliencia",
      "body": [
        "Los diseños de varias zonas y regiones resuelven problemas distintos. Empieza por la disponibilidad necesaria y considera replicación, tiempo de recuperación y costo.",
        "Lee la <a href=\"https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html\" target=\"_blank\" rel=\"noopener noreferrer\">referencia oficial</a>. Verificada el 7 de diciembre de 2026."
      ],
      "key": "Una zona está dentro de una región. La resiliencia requiere diseño."
    }
  ]
});
