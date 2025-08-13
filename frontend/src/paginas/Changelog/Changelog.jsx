import React from 'react';
import './Changelog.css';

// Página pública de Changelog / Roadmap (versión 1.0.0 en desarrollo)
// Lenguaje no técnico: explica qué puede hacer el sistema hoy

const version = '1.0.0 (Desarrollo)';

const sections = [
  {
    title: 'Autenticación y Usuarios',
    description: 'Permite crear cuentas, iniciar sesión y gestionar sesión actual.',
    endpoints: [
      { method: 'POST', path: '/api/v1/auth/register', label: 'Crear cuenta de usuario (personal normal)' },
      { method: 'POST', path: '/api/v1/auth/register-owner', label: 'Registrar propietario y restaurante inicial' },
      { method: 'POST', path: '/api/v1/auth/login', label: 'Iniciar sesión con email y contraseña' },
      { method: 'GET', path: '/api/v1/auth/me', label: 'Ver mis datos básicos y del restaurante asociado' },
      { method: 'POST', path: '/api/v1/auth/logout', label: 'Cerrar sesión' },
      { method: 'POST', path: '/api/v1/auth/create-staff', label: 'Crear personal (solo dueño)' }
    ]
  },
  {
    title: 'Restaurante',
    description: 'Datos generales y configuración del restaurante.',
    endpoints: [
      { method: 'POST', path: '/api/v1/restaurant/create', label: 'Crear restaurante adicional' },
      { method: 'POST', path: '/api/v1/restaurant/setup-plan', label: 'Configurar plan de suscripción inicial' },
      { method: 'GET', path: '/api/v1/restaurant/', label: 'Obtener datos del restaurante' },
      { method: 'PUT', path: '/api/v1/restaurant/settings', label: 'Actualizar configuraciones básicas' },
      { method: 'GET', path: '/api/v1/restaurant/analytics', label: 'Ver métricas y analíticas' }
    ]
  },
  {
    title: 'Mesas',
    description: 'Gestión de mesas para asignar pedidos y seguimiento.',
    endpoints: [
      { method: 'GET', path: '/api/v1/tables', label: 'Listar mesas' },
      { method: 'POST', path: '/api/v1/tables', label: 'Crear mesa' },
      { method: 'GET', path: '/api/v1/tables/:id', label: 'Ver mesa específica' },
      { method: 'PUT', path: '/api/v1/tables/:id', label: 'Actualizar mesa' },
      { method: 'DELETE', path: '/api/v1/tables/:id', label: 'Eliminar mesa' },
      { method: 'PATCH', path: '/api/v1/tables/:id/status', label: 'Actualizar estado (ocupada, disponible, etc.)' }
    ]
  },
  {
    title: 'Menú',
    description: 'Gestión de platos / ítems del menú y categorías.',
    endpoints: [
      { method: 'GET', path: '/api/v1/menu', label: 'Listar ítems del menú' },
      { method: 'POST', path: '/api/v1/menu', label: 'Crear ítem nuevo' },
      { method: 'GET', path: '/api/v1/menu/categories', label: 'Listar categorías disponibles' },
      { method: 'GET', path: '/api/v1/menu/:id', label: 'Ver detalle de un ítem' },
      { method: 'PUT', path: '/api/v1/menu/:id', label: 'Actualizar ítem' },
      { method: 'DELETE', path: '/api/v1/menu/:id', label: 'Eliminar ítem' },
      { method: 'PATCH', path: '/api/v1/menu/:id/availability', label: 'Cambiar disponibilidad (ej: activar/desactivar en menú)' }
    ]
  },
  {
    title: 'Ingredientes',
    description: 'Control de inventario y estado de ingredientes usados en recetas.',
    endpoints: [
      { method: 'GET', path: '/api/v1/restaurants/:restaurantId/ingredients', label: 'Listar ingredientes' },
      { method: 'POST', path: '/api/v1/restaurants/:restaurantId/ingredients', label: 'Crear ingrediente' },
      { method: 'GET', path: '/api/v1/restaurants/:restaurantId/ingredients/low-stock', label: 'Ver ingredientes con bajo stock' },
      { method: 'POST', path: '/api/v1/restaurants/:restaurantId/ingredients/check-availability', label: 'Verificar disponibilidad para recetas' },
      { method: 'GET', path: '/api/v1/restaurants/:restaurantId/ingredients/usage-stats', label: 'Ver estadísticas de uso' },
      { method: 'PATCH', path: '/api/v1/restaurants/:restaurantId/ingredients/bulk-stock-update', label: 'Actualizar stock en lote' },
      { method: 'GET', path: '/api/v1/restaurants/:restaurantId/ingredients/category/:category', label: 'Listar ingredientes por categoría' },
      { method: 'GET', path: '/api/v1/restaurants/:restaurantId/ingredients/:id', label: 'Ver un ingrediente' },
      { method: 'PUT', path: '/api/v1/restaurants/:restaurantId/ingredients/:id', label: 'Actualizar ingrediente' },
      { method: 'DELETE', path: '/api/v1/restaurants/:restaurantId/ingredients/:id', label: 'Eliminar ingrediente' },
      { method: 'PATCH', path: '/api/v1/restaurants/:restaurantId/ingredients/:id/stock', label: 'Actualizar stock puntual' }
    ]
  },
  {
    title: 'Órdenes / Pedidos',
    description: 'Creación y seguimiento de pedidos con ítems y estado.',
    endpoints: [
      { method: 'GET', path: '/api/v1/orders', label: 'Listar pedidos' },
      { method: 'POST', path: '/api/v1/orders', label: 'Crear pedido' },
      { method: 'POST', path: '/api/v1/orders/custom-menu', label: 'Crear menú personalizado' },
      { method: 'POST', path: '/api/v1/orders/custom-menu/calculate', label: 'Calcular costo del menú personalizado' },
      { method: 'GET', path: '/api/v1/orders/custom-menu/ingredients', label: 'Listar ingredientes disponibles para personalizar' },
      { method: 'GET', path: '/api/v1/orders/active', label: 'Listar pedidos activos' },
      { method: 'GET', path: '/api/v1/orders/table/:tableId', label: 'Ver pedidos por mesa' },
      { method: 'GET', path: '/api/v1/orders/:id', label: 'Ver detalle de un pedido' },
      { method: 'PUT', path: '/api/v1/orders/:id', label: 'Actualizar pedido' },
      { method: 'DELETE', path: '/api/v1/orders/:id', label: 'Eliminar pedido' },
      { method: 'PATCH', path: '/api/v1/orders/:id/status', label: 'Cambiar estado (ej: preparando, servido)' },
      { method: 'POST', path: '/api/v1/orders/:id/items', label: 'Agregar ítem a pedido' },
      { method: 'PUT', path: '/api/v1/orders/:id/items/:itemId', label: 'Actualizar ítem del pedido' },
      { method: 'DELETE', path: '/api/v1/orders/:id/items/:itemId', label: 'Eliminar ítem del pedido' }
    ]
  },
  {
    title: 'Pagos',
    description: 'Procesamiento y control de pagos y reembolsos.',
    endpoints: [
      { method: 'GET', path: '/api/v1/payments', label: 'Listar pagos' },
      { method: 'GET', path: '/api/v1/payments/methods', label: 'Listar métodos disponibles' },
      { method: 'GET', path: '/api/v1/payments/daily-summary', label: 'Resumen diario de pagos' },
      { method: 'POST', path: '/api/v1/payments/process', label: 'Procesar un pago' },
      { method: 'GET', path: '/api/v1/payments/:id', label: 'Ver detalle de un pago' },
      { method: 'POST', path: '/api/v1/payments/:id/refund', label: 'Solicitar reembolso' }
    ]
  },
  {
    title: 'Personal / Staff',
    description: 'Gestión del personal del restaurante y sus horarios.',
    endpoints: [
      { method: 'GET', path: '/api/v1/staff', label: 'Listar personal' },
      { method: 'POST', path: '/api/v1/staff', label: 'Crear miembro del personal' },
      { method: 'GET', path: '/api/v1/staff/:id', label: 'Ver un miembro del personal' },
      { method: 'PUT', path: '/api/v1/staff/:id', label: 'Actualizar miembro del personal' },
      { method: 'DELETE', path: '/api/v1/staff/:id', label: 'Eliminar miembro del personal' },
      { method: 'PATCH', path: '/api/v1/staff/:id/status', label: 'Cambiar estado (activo/inactivo)' },
      { method: 'GET', path: '/api/v1/staff/:id/schedule', label: 'Ver horario' },
      { method: 'PUT', path: '/api/v1/staff/:id/schedule', label: 'Actualizar horario' }
    ]
  },
  {
    title: 'Suscripciones',
    description: 'Planes y control del uso de límites (algunos endpoints son públicos).',
    endpoints: [
      { method: 'GET', path: '/api/v1/subscriptions/plans', label: 'Listar planes disponibles (público)' },
      { method: 'GET', path: '/api/v1/subscriptions/plans/:tier', label: 'Ver un plan específico (público)' },
      { method: 'POST', path: '/api/v1/subscriptions', label: 'Crear suscripción para el restaurante' },
      { method: 'GET', path: '/api/v1/subscriptions/current', label: 'Ver suscripción actual' },
      { method: 'PUT', path: '/api/v1/subscriptions/change', label: 'Cambiar de plan' },
      { method: 'DELETE', path: '/api/v1/subscriptions/cancel', label: 'Cancelar suscripción' },
      { method: 'GET', path: '/api/v1/subscriptions/analytics', label: 'Ver analíticas de suscripción' },
      { method: 'GET', path: '/api/v1/subscriptions/limits/:limitType', label: 'Verificar un límite de uso' },
      { method: 'POST', path: '/api/v1/subscriptions/usage', label: 'Actualizar consumo actual' },
      { method: 'POST', path: '/api/v1/subscriptions/initialize', label: 'Inicializar suscripción para nuevo restaurante' }
    ]
  }
];

export default function Changelog() {
  return (
    <div className="changelog-container">
      <h1>Changelog / Versión {version}</h1>
      <p className="intro">
        Esta página resume las funcionalidades actuales del sistema de gestión de restaurantes.
        El objetivo es que cualquier persona (aunque no sea técnica) pueda entender qué se puede hacer.
      </p>
      <div className="legend">
        <strong>Métodos:</strong> GET = Obtener datos, POST = Crear o acción, PUT = Actualizar completo, PATCH = Cambio parcial, DELETE = Eliminar.
      </div>
      {sections.map(section => (
        <div key={section.title} className="section">
          <h2>{section.title}</h2>
            <p className="section-desc">{section.description}</p>
            <ul className="endpoint-list">
              {section.endpoints.map(ep => (
                <li key={ep.method + ep.path}>
                  <span className={`badge badge-${ep.method.toLowerCase()}`}>{ep.method}</span>
                  <code className="path">{ep.path}</code>
                  <span className="label">{ep.label}</span>
                </li>
              ))}
            </ul>
        </div>
      ))}
      <footer className="footer-note">
        Próximas mejoras planeadas: Optimización de rendimiento, reportes avanzados y soporte multi-sucursal.
      </footer>
    </div>
  );
}
