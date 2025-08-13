import React from 'react';
import './ProgressOverview.css';

/* Página pública de alto nivel: visión rápida del estado del proyecto */
const phases = [
  { area: 'Autenticación & Usuarios', status: 'Completado', detail: 'Registro, login, cierre de sesión, "me", creación de staff básico.' },
  { area: 'Gestión de Mesas', status: 'Funcional', detail: 'CRUD completo + cambio de estado.' },
  { area: 'Menú', status: 'Funcional', detail: 'CRUD ítems, categorías, disponibilidad dinámica.' },
  { area: 'Inventario', status: 'Funcional (backend)', detail: 'API avanzada (stock, low-stock, usage, bulk). UI pendiente → se mostrará luego.' },
  { area: 'Pedidos', status: 'Funcional', detail: 'CRUD, items, estados, menú personalizado y cálculo de costo.' },
  { area: 'Pagos', status: 'Beta', detail: 'Endpoints listan, resumen diario, procesar y reembolsar. UI parcial.' },
  { area: 'Staff', status: 'Funcional', detail: 'CRUD staff, estado y horarios operativos.' },
  { area: 'Suscripciones', status: 'Funcional (backend)', detail: 'Planes, creación, cambio, cancelación, límites, analíticas básicas. UI mínima.' },
  { area: 'Analíticas', status: 'Parcial', detail: 'Algunos endpoints (restaurante, ingredientes); falta dashboard visual.' },
  { area: 'Multi-sucursal', status: 'Planeado', detail: 'Creación adicional soportada; falta selector y panel unificado.' },
];

const legend = [
  { label: 'Completado', color: 'var(--color-accent)' },
  { label: 'Funcional', color: '#6fbf73' },
  { label: 'Funcional (backend)', color: '#0ea5e9' },
  { label: 'Beta', color: '#f59e0b' },
  { label: 'Parcial', color: '#6366f1' },
  { label: 'Planeado', color: '#94a3b8' }
];

export default function ProgressOverview() {
  return (
    <div className='progress-wrapper'>
      <h1 className='progress-title'>Estado General del Proyecto</h1>
      <p className='progress-intro'>Visión simplificada del avance de la versión 1.0.0 (en desarrollo). Esta página evita tecnicismos y permite entender qué ya existe y qué viene después.</p>
      <div className='progress-legend'>
        {legend.map(l => (
          <span key={l.label} className='legend-item'>
            <span className='dot' style={{ background: l.color }} /> {l.label}
          </span>
        ))}
      </div>
      <ul className='progress-list'>
        {phases.map(p => (
          <li key={p.area} className='progress-item'>
            <div className='area'>{p.area}</div>
            <div className={`status status--${p.status.split(' ')[0].toLowerCase()}`} data-status={p.status}>{p.status}</div>
            <div className='detail'>{p.detail}</div>
          </li>
        ))}
      </ul>
      <div className='next-steps'>
        <h2>Próximos Enfoques</h2>
        <ol>
          <li>Optimizar rendimiento general y tiempos de respuesta.</li>
          <li>Implementar analíticas avanzadas y reportes descargables.</li>
          <li>Soporte para múltiples sucursales.</li>
          <li>Mejoras de experiencia móvil para personal.</li>
        </ol>
      </div>
      <footer className='progress-footer'>Actualizado hoy · Esta vista es orientativa y puede cambiar conforme al desarrollo.</footer>
    </div>
  );
}
