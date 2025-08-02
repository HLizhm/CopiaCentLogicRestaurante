import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

// Configuración de Swagger completamente aislada
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Gestión de Restaurantes CentLogic',
      version: '1.0.0',
      description: 'Sistema completo de gestión de restaurantes con API RESTful. Incluye manejo de ingredientes, menús, órdenes, pagos y personal.',
      contact: {
        name: 'Equipo CentLogic Restaurant',
        email: 'support@centlogicrestaurant.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000/api/v1',
        description: 'Servidor de desarrollo'
      },
      {
        url: 'https://api.centlogicrestaurant.com/v1',
        description: 'Servidor de producción'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Token JWT obtenido del endpoint de login'
        }
      },
      schemas: {
        // Esquemas principales
        User: {
          type: 'object',
          required: ['name', 'email', 'password', 'role'],
          properties: {
            _id: {
              type: 'string',
              description: 'Identificador único del usuario'
            },
            name: {
              type: 'string',
              maxLength: 50,
              description: 'Nombre completo del usuario'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Correo electrónico único del usuario'
            },
            role: {
              type: 'string',
              enum: ['gerente', 'cajero', 'mesero'],
              description: 'Rol del usuario en el restaurante'
            },
            restaurantId: {
              type: 'string',
              description: 'ID del restaurante al que pertenece el usuario'
            },
            isActive: {
              type: 'boolean',
              default: true,
              description: 'Indica si la cuenta del usuario está activa'
            },
            lastLogin: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha y hora del último inicio de sesión'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación del usuario'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de última actualización'
            }
          }
        },
        Restaurant: {
          type: 'object',
          required: ['name', 'address', 'phone'],
          properties: {
            _id: {
              type: 'string',
              description: 'Identificador único del restaurante'
            },
            name: {
              type: 'string',
              maxLength: 100,
              description: 'Nombre del restaurante'
            },
            address: {
              type: 'string',
              description: 'Dirección física completa del restaurante'
            },
            phone: {
              type: 'string',
              description: 'Número de teléfono de contacto'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Correo electrónico de contacto'
            },
            settings: {
              type: 'object',
              description: 'Configuraciones del restaurante',
              properties: {
                currency: {
                  type: 'string',
                  default: 'USD',
                  description: 'Moneda utilizada'
                },
                timezone: {
                  type: 'string',
                  default: 'UTC',
                  description: 'Zona horaria del restaurante'
                },
                taxRate: {
                  type: 'number',
                  minimum: 0,
                  maximum: 1,
                  default: 0,
                  description: 'Tasa de impuestos (0.0 a 1.0)'
                }
              }
            },
            isActive: {
              type: 'boolean',
              default: true,
              description: 'Indica si el restaurante está activo'
            }
          }
        },
        Ingredient: {
          type: 'object',
          required: ['name', 'category', 'basePrice', 'unit', 'restaurantId'],
          properties: {
            _id: {
              type: 'string',
              description: 'Identificador único del ingrediente'
            },
            name: {
              type: 'string',
              maxLength: 100,
              description: 'Nombre del ingrediente'
            },
            description: {
              type: 'string',
              maxLength: 300,
              description: 'Descripción detallada del ingrediente'
            },
            category: {
              type: 'string',
              enum: ['protein', 'vegetable', 'fruit', 'grain', 'dairy', 'spice', 'sauce', 'oil', 'nuts', 'seafood', 'meat', 'herb', 'beverage', 'garnish'],
              description: 'Categoría del ingrediente (proteína, vegetal, fruta, etc.)'
            },
            basePrice: {
              type: 'number',
              minimum: 0,
              description: 'Precio base por unidad de medida'
            },
            unit: {
              type: 'string',
              enum: ['gram', 'kg', 'piece', 'ml', 'liter', 'cup', 'tablespoon', 'teaspoon', 'slice'],
              description: 'Unidad de medida del ingrediente'
            },
            allergens: {
              type: 'array',
              items: {
                type: 'string',
                enum: ['gluten', 'dairy', 'eggs', 'fish', 'shellfish', 'tree_nuts', 'peanuts', 'soy', 'sesame', 'mustard', 'celery', 'lupin']
              },
              description: 'Lista de alérgenos presentes en el ingrediente'
            },
            stockQuantity: {
              type: 'number',
              minimum: 0,
              default: 0,
              description: 'Cantidad actual disponible en inventario'
            },
            minStockLevel: {
              type: 'number',
              minimum: 0,
              default: 10,
              description: 'Nivel mínimo de inventario antes de alertar'
            },
            restaurantId: {
              type: 'string',
              description: 'ID del restaurante al que pertenece este ingrediente'
            },
            isAvailable: {
              type: 'boolean',
              default: true,
              description: 'Indica si el ingrediente está disponible para uso'
            },
            isActive: {
              type: 'boolean',
              default: true,
              description: 'Indica si el ingrediente está activo en el sistema'
            }
          }
        },
        MenuItem: {
          type: 'object',
          required: ['name', 'category', 'ingredients', 'restaurantId'],
          properties: {
            _id: {
              type: 'string',
              description: 'Identificador único del elemento del menú'
            },
            name: {
              type: 'string',
              maxLength: 100,
              description: 'Nombre del platillo o bebida'
            },
            description: {
              type: 'string',
              maxLength: 500,
              description: 'Descripción detallada del platillo'
            },
            basePrice: {
              type: 'number',
              minimum: 0,
              description: 'Precio base antes del cálculo de ingredientes'
            },
            category: {
              type: 'string',
              enum: ['entrada', 'principal', 'postre', 'bebida', 'especial'],
              description: 'Categoría del elemento del menú'
            },
            ingredients: {
              type: 'array',
              description: 'Lista de ingredientes que componen el platillo',
              items: {
                type: 'object',
                properties: {
                  ingredient: {
                    type: 'string',
                    description: 'ID del ingrediente utilizado'
                  },
                  quantity: {
                    type: 'number',
                    minimum: 0,
                    description: 'Cantidad del ingrediente requerida'
                  },
                  isOptional: {
                    type: 'boolean',
                    default: false,
                    description: 'Indica si el ingrediente es opcional'
                  },
                  isSubstitutable: {
                    type: 'boolean',
                    default: false,
                    description: 'Indica si el ingrediente puede ser sustituido'
                  }
                }
              }
            },
            preparationTime: {
              type: 'number',
              minimum: 1,
              default: 15,
              description: 'Tiempo estimado de preparación en minutos'
            },
            isAvailable: {
              type: 'boolean',
              default: true,
              description: 'Indica si el elemento está disponible para ordenar'
            },
            isActive: {
              type: 'boolean',
              default: true,
              description: 'Indica si el elemento está activo en el menú'
            }
          }
        },
        Order: {
          type: 'object',
          required: ['tableNumber', 'items', 'restaurantId'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID único de la orden'
            },
            orderNumber: {
              type: 'string',
              description: 'Número único de orden'
            },
            restaurantId: {
              type: 'string',
              description: 'ID del restaurante'
            },
            tableNumber: {
              type: 'number',
              description: 'Número de mesa'
            },
            waiterId: {
              type: 'string',
              description: 'ID del mesero asignado'
            },
            items: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  menuItem: {
                    type: 'string',
                    description: 'ID del elemento del menú'
                  },
                  quantity: {
                    type: 'number',
                    minimum: 1
                  },
                  basePrice: {
                    type: 'number'
                  },
                  finalPrice: {
                    type: 'number'
                  },
                  specialInstructions: {
                    type: 'string',
                    maxLength: 200
                  },
                  status: {
                    type: 'string',
                    enum: ['pendiente', 'preparando', 'listo', 'servido'],
                    default: 'pendiente'
                  }
                }
              }
            },
            status: {
              type: 'string',
              enum: ['pendiente', 'preparando', 'listo', 'servido', 'cancelado'],
              default: 'pendiente'
            },
            subtotal: {
              type: 'number',
              description: 'Subtotal de la orden'
            },
            tax: {
              type: 'number',
              description: 'Impuestos aplicados'
            },
            total: {
              type: 'number',
              description: 'Total final'
            },
            paymentMethod: {
              type: 'string',
              enum: ['efectivo', 'tarjeta', 'movil'],
              default: 'efectivo'
            },
            isPaid: {
              type: 'boolean',
              default: false
            },
            notes: {
              type: 'string',
              maxLength: 500
            }
          }
        },
        Payment: {
          type: 'object',
          required: ['orderId', 'amount', 'paymentMethod', 'restaurantId'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID único del pago'
            },
            orderId: {
              type: 'string',
              description: 'ID de la orden asociada'
            },
            amount: {
              type: 'number',
              minimum: 0,
              description: 'Monto del pago'
            },
            paymentMethod: {
              type: 'string',
              enum: ['efectivo', 'tarjeta', 'digital'],
              description: 'Método de pago'
            },
            status: {
              type: 'string',
              enum: ['pendiente', 'completado', 'fallido', 'reembolsado', 'parcialmente_reembolsado'],
              default: 'pendiente'
            },
            transactionId: {
              type: 'string',
              description: 'ID de transacción externa'
            },
            restaurantId: {
              type: 'string',
              description: 'ID del restaurante'
            },
            processedBy: {
              type: 'string',
              description: 'ID del empleado que procesó el pago'
            },
            notes: {
              type: 'string',
              description: 'Notas adicionales'
            }
          }
        },
        Table: {
          type: 'object',
          required: ['number', 'capacity', 'restaurantId'],
          properties: {
            _id: {
              type: 'string',
              description: 'ID único de la mesa'
            },
            number: {
              type: 'integer',
              minimum: 1,
              description: 'Número de mesa'
            },
            capacity: {
              type: 'integer',
              minimum: 1,
              maximum: 20,
              description: 'Capacidad máxima'
            },
            status: {
              type: 'string',
              enum: ['disponible', 'ocupada', 'reservada', 'mantenimiento'],
              default: 'disponible'
            },
            location: {
              type: 'string',
              maxLength: 100,
              description: 'Ubicación en el restaurante'
            },
            restaurantId: {
              type: 'string',
              description: 'ID del restaurante'
            },
            currentOrder: {
              type: 'string',
              description: 'ID de la orden actual si está ocupada'
            },
            reservationTime: {
              type: 'string',
              format: 'date-time',
              description: 'Hora de reservación'
            }
          }
        },
        // Esquemas de respuesta
        RespuestaExitosa: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
              description: 'Indica si la operación fue exitosa'
            },
            data: {
              type: 'object',
              description: 'Datos de respuesta'
            },
            message: {
              type: 'string',
              description: 'Mensaje descriptivo de la operación'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Marca de tiempo de la respuesta'
            }
          }
        },
        RespuestaError: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
              description: 'Indica que la operación falló'
            },
            error: {
              type: 'string',
              description: 'Mensaje de error'
            },
            details: {
              type: 'object',
              description: 'Detalles adicionales del error'
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
              description: 'Marca de tiempo del error'
            }
          }
        },
        // Esquemas de autenticación
        SolicitudLogin: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'manager@centlogic.com',
              description: 'Correo electrónico del usuario'
            },
            password: {
              type: 'string',
              minLength: 6,
              example: 'password123',
              description: 'Contraseña del usuario (mínimo 6 caracteres)'
            }
          }
        },
        SolicitudRegistro: {
          type: 'object',
          required: ['name', 'email', 'password', 'role'],
          properties: {
            name: {
              type: 'string',
              maxLength: 50,
              example: 'Juan Pérez',
              description: 'Nombre completo del usuario'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'juan@example.com',
              description: 'Correo electrónico único'
            },
            password: {
              type: 'string',
              minLength: 6,
              example: 'password123',
              description: 'Contraseña (mínimo 6 caracteres)'
            },
            role: {
              type: 'string',
              enum: ['gerente', 'cajero', 'mesero'],
              example: 'mesero',
              description: 'Rol del usuario en el restaurante'
            }
          }
        },
        RespuestaAutenticacion: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
              description: 'Indica si la autenticación fue exitosa'
            },
            token: {
              type: 'string',
              description: 'Token JWT para autenticación en futuras peticiones'
            },
            user: {
              $ref: '#/components/schemas/User',
              description: 'Información del usuario autenticado'
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ],
    paths: {
      // Rutas de Autenticación
      '/auth/register': {
        post: {
          tags: ['Autenticación'],
          summary: 'Registrar nuevo usuario',
          description: 'Registra un nuevo usuario en el sistema con el rol especificado',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SolicitudRegistro'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Usuario registrado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaAutenticacion'
                  }
                }
              }
            },
            400: {
              description: 'Error de validación',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        }
      },
      '/auth/login': {
        post: {
          tags: ['Autenticación'],
          summary: 'Iniciar sesión',
          description: 'Autentica un usuario y devuelve un token JWT',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SolicitudLogin'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Autenticación exitosa',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaAutenticacion'
                  }
                }
              }
            },
            401: {
              description: 'Credenciales inválidas',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        }
      },
      '/auth/me': {
        get: {
          tags: ['Autenticación'],
          summary: 'Obtener información del usuario actual',
          description: 'Devuelve la información del usuario autenticado',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Información del usuario obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/User'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            401: {
              description: 'Token inválido o expirado',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        }
      },
      '/auth/logout': {
        post: {
          tags: ['Autenticación'],
          summary: 'Cerrar sesión',
          description: 'Cierra la sesión del usuario actual',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Sesión cerrada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaExitosa'
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Restaurantes
      '/restaurant': {
        post: {
          tags: ['Restaurantes'],
          summary: 'Crear nuevo restaurante',
          description: 'Crea un nuevo restaurante en el sistema',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Restaurant'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Restaurante creado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Restaurant'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            400: {
              description: 'Error de validación',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        },
        get: {
          tags: ['Restaurantes'],
          summary: 'Listar restaurantes',
          description: 'Obtiene una lista de todos los restaurantes',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de restaurantes obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Restaurant'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/restaurant/{id}': {
        get: {
          tags: ['Restaurantes'],
          summary: 'Obtener restaurante por ID',
          description: 'Obtiene la información de un restaurante específico',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del restaurante'
            }
          ],
          responses: {
            200: {
              description: 'Información del restaurante obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Restaurant'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            404: {
              description: 'Restaurante no encontrado',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        },
        put: {
          tags: ['Restaurantes'],
          summary: 'Actualizar restaurante',
          description: 'Actualiza la información de un restaurante existente',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del restaurante'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Restaurant'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Restaurante actualizado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Restaurant'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            404: {
              description: 'Restaurante no encontrado',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        },
        delete: {
          tags: ['Restaurantes'],
          summary: 'Eliminar restaurante',
          description: 'Elimina un restaurante del sistema',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del restaurante'
            }
          ],
          responses: {
            200: {
              description: 'Restaurante eliminado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaExitosa'
                  }
                }
              }
            },
            404: {
              description: 'Restaurante no encontrado',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Ingredientes
      '/restaurants/{restaurantId}/ingredients': {
        get: {
          tags: ['Ingredientes'],
          summary: 'Listar ingredientes del restaurante',
          description: 'Obtiene todos los ingredientes de un restaurante específico',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'restaurantId',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del restaurante'
            }
          ],
          responses: {
            200: {
              description: 'Lista de ingredientes obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Ingredient'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        post: {
          tags: ['Ingredientes'],
          summary: 'Crear nuevo ingrediente',
          description: 'Crea un nuevo ingrediente para el restaurante',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'restaurantId',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del restaurante'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Ingredient'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Ingrediente creado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Ingredient'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            400: {
              description: 'Error de validación',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Menú
      '/menu': {
        get: {
          tags: ['Menú'],
          summary: 'Listar elementos del menú',
          description: 'Obtiene todos los elementos del menú',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de elementos del menú obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/MenuItem'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        post: {
          tags: ['Menú'],
          summary: 'Crear elemento del menú',
          description: 'Crea un nuevo elemento del menú',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/MenuItem'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Elemento del menú creado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/MenuItem'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/menu/{id}': {
        get: {
          tags: ['Menú'],
          summary: 'Obtener elemento del menú por ID',
          description: 'Obtiene un elemento específico del menú',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del elemento del menú'
            }
          ],
          responses: {
            200: {
              description: 'Elemento del menú obtenido exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/MenuItem'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            404: {
              description: 'Elemento del menú no encontrado',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        },
        put: {
          tags: ['Menú'],
          summary: 'Actualizar elemento del menú',
          description: 'Actualiza un elemento existente del menú',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del elemento del menú'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/MenuItem'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Elemento del menú actualizado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/MenuItem'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        delete: {
          tags: ['Menú'],
          summary: 'Eliminar elemento del menú',
          description: 'Elimina un elemento del menú',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del elemento del menú'
            }
          ],
          responses: {
            200: {
              description: 'Elemento del menú eliminado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaExitosa'
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Órdenes
      '/orders': {
        get: {
          tags: ['Órdenes'],
          summary: 'Listar órdenes',
          description: 'Obtiene todas las órdenes del restaurante',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de órdenes obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Order'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        post: {
          tags: ['Órdenes'],
          summary: 'Crear nueva orden',
          description: 'Crea una nueva orden para una mesa',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Order'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Orden creada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Order'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/orders/active': {
        get: {
          tags: ['Órdenes'],
          summary: 'Listar órdenes activas',
          description: 'Obtiene todas las órdenes que están siendo preparadas o están listas',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de órdenes activas obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Order'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/orders/custom-menu/ingredients': {
        get: {
          tags: ['Menú Personalizado'],
          summary: 'Obtener ingredientes disponibles',
          description: 'Lista todos los ingredientes disponibles para crear menús personalizados',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              in: 'query',
              name: 'category',
              schema: {
                type: 'string',
                enum: ['proteina', 'verdura', 'fruta', 'grano', 'lacteo', 'especia', 'salsa', 'aceite', 'frutos_secos', 'mariscos', 'carne', 'hierba', 'bebida', 'guarnicion']
              },
              description: 'Filtrar por categoría de ingrediente'
            },
            {
              in: 'query',
              name: 'search',
              schema: {
                type: 'string'
              },
              description: 'Buscar por nombre o descripción'
            }
          ],
          responses: {
            200: {
              description: 'Lista de ingredientes disponibles',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: {
                        type: 'string',
                        example: 'success'
                      },
                      count: {
                        type: 'integer'
                      },
                      data: {
                        type: 'object',
                        properties: {
                          ingredients: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Ingredient'
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/orders/custom-menu/calculate': {
        post: {
          tags: ['Menú Personalizado'],
          summary: 'Calcular costo de menú personalizado',
          description: 'Calcula el costo total de un menú personalizado sin crear la orden',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['ingredients'],
                  properties: {
                    ingredients: {
                      type: 'array',
                      items: {
                        type: 'object',
                        required: ['quantity'],
                        properties: {
                          ingredientId: {
                            type: 'string',
                            description: 'ID del ingrediente (opcional si se proporciona ingredientName)'
                          },
                          ingredientName: {
                            type: 'string',
                            description: 'Nombre del ingrediente (opcional si se proporciona ingredientId)'
                          },
                          quantity: {
                            type: 'number',
                            minimum: 1,
                            description: 'Cantidad del ingrediente'
                          }
                        },
                        description: 'Debe proporcionar ya sea ingredientId o ingredientName'
                      }
                    }
                  }
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Cálculo de costo exitoso',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: {
                        type: 'string',
                        example: 'success'
                      },
                      data: {
                        type: 'object',
                        properties: {
                          totalCost: {
                            type: 'number',
                            description: 'Costo total calculado'
                          },
                          breakdown: {
                            type: 'array',
                            items: {
                              type: 'object',
                              properties: {
                                id: {
                                  type: 'string'
                                },
                                name: {
                                  type: 'string'
                                },
                                quantity: {
                                  type: 'number'
                                },
                                unit: {
                                  type: 'string'
                                },
                                unitPrice: {
                                  type: 'number'
                                },
                                totalPrice: {
                                  type: 'number'
                                },
                                category: {
                                  type: 'string'
                                },
                                allergens: {
                                  type: 'array',
                                  items: {
                                    type: 'string'
                                  }
                                }
                              }
                            }
                          },
                          summary: {
                            type: 'object',
                            properties: {
                              totalIngredients: {
                                type: 'integer'
                              },
                              estimatedPreparationTime: {
                                type: 'integer'
                              },
                              allergens: {
                                type: 'array',
                                items: {
                                  type: 'string'
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      '/orders/custom-menu': {
        post: {
          tags: ['Menú Personalizado'],
          summary: 'Crear orden de menú personalizado',
          description: 'Crea una orden con un menú completamente personalizado usando ingredientes individuales',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['tableNumber', 'ingredients'],
                  properties: {
                    tableNumber: {
                      type: 'integer',
                      minimum: 1,
                      description: 'Número de mesa'
                    },
                    customMenuName: {
                      type: 'string',
                      description: 'Nombre personalizado del menú',
                      default: 'Menú Personalizado'
                    },
                    ingredients: {
                      type: 'array',
                      items: {
                        type: 'object',
                        required: ['quantity'],
                        properties: {
                          ingredientId: {
                            type: 'string',
                            description: 'ID del ingrediente (opcional si se proporciona ingredientName)'
                          },
                          ingredientName: {
                            type: 'string',
                            description: 'Nombre del ingrediente (opcional si se proporciona ingredientId)'
                          },
                          quantity: {
                            type: 'number',
                            minimum: 1,
                            description: 'Cantidad del ingrediente'
                          },
                          notes: {
                            type: 'string',
                            description: 'Notas especiales para el ingrediente'
                          }
                        }
                      }
                    },
                    notes: {
                      type: 'string',
                      description: 'Notas adicionales para la orden'
                    }
                  }
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Orden de menú personalizado creada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    properties: {
                      status: {
                        type: 'string',
                        example: 'success'
                      },
                      message: {
                        type: 'string',
                        example: 'Custom menu order created successfully'
                      },
                      data: {
                        type: 'object',
                        properties: {
                          order: {
                            $ref: '#/components/schemas/Order'
                          },
                          totalCost: {
                            type: 'number'
                          },
                          breakdown: {
                            type: 'array',
                            items: {
                              type: 'object'
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            400: {
              description: 'Datos de entrada inválidos'
            },
            403: {
              description: 'Sin permisos (no es mesero o ingrediente de otro restaurante)'
            },
            404: {
              description: 'Ingrediente no encontrado'
            },
            422: {
              description: 'Stock insuficiente o ingrediente no disponible'
            }
          }
        }
      },
      '/orders/{id}': {
        get: {
          tags: ['Órdenes'],
          summary: 'Obtener orden por ID',
          description: 'Obtiene una orden específica',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID de la orden'
            }
          ],
          responses: {
            200: {
              description: 'Orden obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Order'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            },
            404: {
              description: 'Orden no encontrada',
              content: {
                'application/json': {
                  schema: {
                    $ref: '#/components/schemas/RespuestaError'
                  }
                }
              }
            }
          }
        },
        put: {
          tags: ['Órdenes'],
          summary: 'Actualizar orden',
          description: 'Actualiza una orden existente',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID de la orden'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Order'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Orden actualizada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Order'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Pagos
      '/payments': {
        get: {
          tags: ['Pagos'],
          summary: 'Listar pagos',
          description: 'Obtiene todos los pagos registrados',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de pagos obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Payment'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        post: {
          tags: ['Pagos'],
          summary: 'Procesar pago',
          description: 'Procesa un nuevo pago para una orden',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Payment'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Pago procesado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Payment'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Mesas
      '/tables': {
        get: {
          tags: ['Mesas'],
          summary: 'Listar mesas',
          description: 'Obtiene todas las mesas del restaurante',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de mesas obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/Table'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        post: {
          tags: ['Mesas'],
          summary: 'Crear nueva mesa',
          description: 'Crea una nueva mesa en el restaurante',
          security: [
            {
              bearerAuth: []
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Table'
                }
              }
            }
          },
          responses: {
            201: {
              description: 'Mesa creada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Table'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/tables/{id}': {
        get: {
          tags: ['Mesas'],
          summary: 'Obtener mesa por ID',
          description: 'Obtiene información de una mesa específica',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID de la mesa'
            }
          ],
          responses: {
            200: {
              description: 'Mesa obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Table'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        put: {
          tags: ['Mesas'],
          summary: 'Actualizar mesa',
          description: 'Actualiza información de una mesa',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID de la mesa'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Table'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Mesa actualizada exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/Table'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      // Rutas de Personal/Staff
      '/staff': {
        get: {
          tags: ['Personal'],
          summary: 'Listar personal',
          description: 'Obtiene lista de todo el personal del restaurante',
          security: [
            {
              bearerAuth: []
            }
          ],
          responses: {
            200: {
              description: 'Lista de personal obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            type: 'array',
                            items: {
                              $ref: '#/components/schemas/User'
                            }
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      },
      '/staff/{id}': {
        get: {
          tags: ['Personal'],
          summary: 'Obtener información de empleado',
          description: 'Obtiene información específica de un empleado',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del empleado'
            }
          ],
          responses: {
            200: {
              description: 'Información del empleado obtenida exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/User'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        },
        put: {
          tags: ['Personal'],
          summary: 'Actualizar información de empleado',
          description: 'Actualiza la información de un empleado',
          security: [
            {
              bearerAuth: []
            }
          ],
          parameters: [
            {
              name: 'id',
              in: 'path',
              required: true,
              schema: {
                type: 'string'
              },
              description: 'ID del empleado'
            }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/User'
                }
              }
            }
          },
          responses: {
            200: {
              description: 'Empleado actualizado exitosamente',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      {
                        $ref: '#/components/schemas/RespuestaExitosa'
                      },
                      {
                        type: 'object',
                        properties: {
                          data: {
                            $ref: '#/components/schemas/User'
                          }
                        }
                      }
                    ]
                  }
                }
              }
            }
          }
        }
      }
    }
  },
  apis: [] 
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);

export const setupSwagger = (app, port = 5000) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { color: #2c3e50; }
      .swagger-ui .scheme-container { background: #f8f9fa; padding: 20px; border-radius: 4px; }
    `,
    customSiteTitle: 'Documentación API - CentLogic Restaurant',
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      showExtensions: true,
      showCommonExtensions: true,
      defaultModelsExpandDepth: 1,
      defaultModelExpandDepth: 1,
      docExpansion: 'list'
    }
  }));

  app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });

  console.log(`📚 Documentación API disponible en: http://localhost:${port}/api-docs`);
  console.log(`📄 Especificación JSON en: http://localhost:${port}/api-docs.json`);
};

export const generateStaticDocs = () => {
  const fs = require('fs');
  const path = require('path');
  
  const docsDir = path.join(process.cwd(), 'docs');
  if (!fs.existsSync(docsDir)) {
    fs.mkdirSync(docsDir);
  }
  
  fs.writeFileSync(
    path.join(docsDir, 'api-spec.json'),
    JSON.stringify(swaggerSpec, null, 2)
  );
  
  console.log('📝 Documentación estática generada en docs/api-spec.json');
};

export default swaggerSpec;
