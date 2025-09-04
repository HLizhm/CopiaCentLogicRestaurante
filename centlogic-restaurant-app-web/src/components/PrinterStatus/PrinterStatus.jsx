import React, { useState, useEffect } from 'react';
import { printService } from '../services/printService';
import './PrinterStatus.css';

const PrinterStatus = () => {
  const [printerStatus, setPrinterStatus] = useState({
    connected: false,
    status: 'disconnected'
  });
  const [printQueue, setPrintQueue] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Obtener estado inicial
    setPrinterStatus(printService.getPrinterStatus());
    loadPrintQueue();

    // Escuchar cambios de estado
    const handleStatusChange = (event) => {
      setPrinterStatus(event.detail);
    };

    const handleJobCompleted = (event) => {
      console.log('Trabajo de impresión completado:', event.detail);
      loadPrintQueue(); // Recargar cola
    };

    const handleJobFailed = (event) => {
      console.error('Trabajo de impresión falló:', event.detail);
      loadPrintQueue(); // Recargar cola
    };

    // Agregar listeners
    window.addEventListener('printerStatusChange', handleStatusChange);
    window.addEventListener('printJobCompleted', handleJobCompleted);
    window.addEventListener('printJobFailed', handleJobFailed);

    // Cleanup
    return () => {
      window.removeEventListener('printerStatusChange', handleStatusChange);
      window.removeEventListener('printJobCompleted', handleJobCompleted);
      window.removeEventListener('printJobFailed', handleJobFailed);
    };
  }, []);

  const loadPrintQueue = async () => {
    try {
      const queue = await printService.getPrintQueue();
      setPrintQueue(queue);
    } catch (error) {
      console.error('Error loading print queue:', error);
    }
  };

  const handleTestPrinter = async () => {
    setIsLoading(true);
    try {
      await printService.testPrinter();
      alert('Prueba de impresión enviada');
    } catch (error) {
      alert('Error en prueba de impresión: ' + error.message);
    }
    setIsLoading(false);
  };

  const handleRetryJob = async (jobId) => {
    try {
      await printService.retryPrintJob(jobId);
      loadPrintQueue();
    } catch (error) {
      alert('Error al reintentar trabajo: ' + error.message);
    }
  };

  const handleCancelJob = async (jobId) => {
    try {
      await printService.cancelPrintJob(jobId);
      loadPrintQueue();
    } catch (error) {
      alert('Error al cancelar trabajo: ' + error.message);
    }
  };

  const getStatusIcon = () => {
    if (!printerStatus.connected) {
      return '🔴';
    }
    switch (printerStatus.status) {
      case 'ready': return '🟢';
      case 'printing': return '🟡';
      case 'error': return '🔴';
      default: return '⚪';
    }
  };

  const getStatusText = () => {
    if (!printerStatus.connected) {
      return 'Desconectado';
    }
    switch (printerStatus.status) {
      case 'ready': return 'Listo';
      case 'printing': return 'Imprimiendo';
      case 'error': return 'Error';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="printer-status">
      <div className="printer-status__header">
        <div className="printer-status__indicator">
          <span className="printer-status__icon">{getStatusIcon()}</span>
          <span className="printer-status__text">
            Impresora: {getStatusText()}
          </span>
        </div>
        
        <button 
          className="btn btn-sm btn-outline-primary"
          onClick={handleTestPrinter}
          disabled={isLoading || !printerStatus.connected}
        >
          {isLoading ? 'Probando...' : 'Probar Impresora'}
        </button>
      </div>

      {printQueue.length > 0 && (
        <div className="printer-status__queue">
          <h6>Cola de Impresión ({printQueue.length})</h6>
          <div className="print-queue-list">
            {printQueue.slice(0, 5).map((job) => (
              <div key={job.id} className={`print-job print-job--${job.status}`}>
                <div className="print-job__info">
                  <span className="print-job__type">{job.type}</span>
                  <span className="print-job__time">
                    {new Date(job.createdAt).toLocaleTimeString()}
                  </span>
                </div>
                
                <div className="print-job__status">
                  {job.status === 'pending' && '⏳'}
                  {job.status === 'printing' && '🖨️'}
                  {job.status === 'completed' && '✅'}
                  {job.status === 'failed' && '❌'}
                </div>

                {job.status === 'failed' && (
                  <div className="print-job__actions">
                    <button 
                      className="btn btn-xs btn-warning"
                      onClick={() => handleRetryJob(job.id)}
                    >
                      Reintentar
                    </button>
                    <button 
                      className="btn btn-xs btn-danger"
                      onClick={() => handleCancelJob(job.id)}
                    >
                      Cancelar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PrinterStatus;
