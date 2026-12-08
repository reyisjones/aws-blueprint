/* Spanish text overlay. Code remains English source. */
AWSL.es.cheatsheets = {
  "yaml": {
    "title": "YAML esencial",
    "intro": "Usa espacios para sangría. Mapas, listas y bloques literales bastan para leer los ejemplos.",
    "blocks": [
      {
        "code": "Mapas, listas, scripts"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "key: value",
              "Entrada de mapa; deja un espacio tras los dos puntos."
            ],
            [
              "- item",
              "Entrada de secuencia."
            ],
            [
              "|",
              "Conserva saltos de línea."
            ],
            [
              "\"0.2\"",
              "Las comillas conservan una cadena."
            ]
          ]
        }
      }
    ]
  },
  "cloudformation": {
    "title": "CloudFormation",
    "intro": "Lee el ejemplo privado completo en samples/infra/site.yaml. Este es un fragmento de estructura.",
    "blocks": [
      {
        "code": "Estructura de plantilla"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "Ref",
              "Devuelve un parámetro o identificador según el tipo."
            ],
            [
              "GetAtt",
              "Lee un atributo documentado."
            ],
            [
              "DependsOn",
              "Añade orden que las referencias no expresan."
            ],
            [
              "Outputs",
              "Valores sin secretos para herramientas y otros stacks."
            ]
          ]
        }
      }
    ]
  },
  "aws-cli": {
    "title": "AWS CLI",
    "intro": "Estos comandos consultan; no despliegan. Comprueba cuenta y región antes de escribir.",
    "blocks": [
      {
        "code": "Consulta identidad y stack"
      }
    ]
  },
  "change-sets": {
    "title": "Símbolos de cambios",
    "intro": "Los símbolos resumen la revisión; lee Action y Replacement de AWS para conocer el significado real.",
    "blocks": [
      {
        "code": "Lee una vista previa"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "+ Add",
              "Nuevo recurso propuesto."
            ],
            [
              "~ Modify",
              "Cambian propiedades; revisa Replacement."
            ],
            [
              "− Remove",
              "El recurso sale del stack según su política de eliminación."
            ],
            [
              "⇄ Replace",
              "Símbolo de Replacement=True/Conditional, no otra Action de AWS."
            ],
            [
              "Sin cambios",
              "Sin actualización de infraestructura; los archivos pueden cambiar."
            ]
          ]
        }
      }
    ]
  },
  "terraform": {
    "title": "Comandos de Terraform y OpenTofu",
    "intro": "Ejecuta dentro de samples/infra/terraform. Elige una herramienta y propietario del estado. Revisa apply y destroy; afectan recursos reales.",
    "blocks": [
      {
        "code": "Ciclo OpenTofu (Terraform tiene los mismos nombres de comandos)"
      }
    ]
  },
  "cdk": {
    "title": "Comandos de AWS CDK",
    "intro": "El ejemplo TypeScript tiene dependencias propias. Leer el sitio no las requiere. Revisa por separado permisos de bootstrap y despliegue.",
    "blocks": [
      {
        "code": "Ejemplo CDK opcional"
      }
    ]
  },
  "iam": {
    "title": "Anatomía de una política IAM",
    "intro": "Esta declaración de permisos no es confianza de rol. Sustituye el bucket solo en una cuenta autorizada.",
    "blocks": [
      {
        "code": "Política de permisos"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "Effect",
              "Allow o Deny; la denegación explícita prevalece."
            ],
            [
              "Action",
              "El permiso de API evaluado."
            ],
            [
              "Resource",
              "El alcance ARN admitido."
            ],
            [
              "Condition",
              "Restricciones adicionales de sujeto o contexto."
            ]
          ]
        }
      }
    ]
  },
  "oidc": {
    "title": "Acceso con OIDC",
    "intro": "Registra el proveedor IAM y restringe confianza al entorno del repositorio. Sigue docs/aws-setup.md. Nunca guardes claves de acceso.",
    "blocks": [
      {
        "code": "Fragmento de job; flujo completo en el repositorio"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "Issuer",
              "https://token.actions.githubusercontent.com"
            ],
            [
              "Audience",
              "sts.amazonaws.com para este ejemplo de AWS comercial."
            ],
            [
              "Subject",
              "repo:OWNER/aws-blueprint:environment:production"
            ],
            [
              "Revisores",
              "Se configuran en el entorno de GitHub, no mediante OIDC."
            ]
          ]
        }
      }
    ]
  },
  "debug": {
    "title": "Depuración",
    "intro": "Empieza por el primer job fallido. Confirma commit, destino y hora. Los registros pueden contener datos sensibles; redacta antes de compartir.",
    "blocks": [
      {
        "code": "Lee evidencia del stack, build y auditoría"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "AccessDenied",
              "Comprueba rol, acción y recurso."
            ],
            [
              "Fallo OIDC",
              "Compara issuer, audience y subject con la confianza."
            ],
            [
              "CREATE_FAILED",
              "Lee el motivo del recurso en eventos."
            ],
            [
              "Jobs omitidos",
              "Revisa el requisito fallido, no solo la omisión."
            ]
          ]
        }
      }
    ]
  },
  "jenkins": {
    "title": "Pipeline declarativo Jenkins",
    "intro": "Jenkinsfile completo para generar el sitio. Configura un agente linux-node separado con Git, Node 24 y Python 3. Jenkins es opcional; el curso no necesita servidor.",
    "blocks": [
      {
        "code": "Genera, comprueba y archiva; sin despliegue AWS"
      },
      {
        "table": {
          "cols": [
            "Elemento",
            "Significado"
          ],
          "rows": [
            [
              "agent",
              "Selecciona dónde ejecutar; separa los builds del controlador."
            ],
            [
              "stages / steps",
              "Grupos de trabajo con nombre y sus comandos."
            ],
            [
              "parallel",
              "Las comprobaciones coinciden; la etapa siguiente espera al grupo."
            ],
            [
              "input / when",
              "Aprobación y filtros; configura permisos por separado."
            ],
            [
              "archiveArtifacts",
              "Conserva la salida generada para inspeccionarla."
            ],
            [
              "post always",
              "Manejo final tras éxito, fallo o cancelación."
            ],
            [
              "Identidad AWS",
              "Usa un rol confiable; OIDC de GitHub no se transfiere automáticamente."
            ]
          ]
        }
      }
    ]
  }
};
