import { useEffect, useMemo, useState } from 'react';
import { Button, Card, CardBody, Chip, Input, Select, SelectItem, Spinner } from '@heroui/react';
import { Calendar, CheckCircle2, Eye, FileText, Printer, RefreshCcw, Search, XCircle } from 'lucide-react';
import useHeaderEffect from '../hooks/useHeaderEffect';
import printService from '../services/printService';

export default function TicketHistory() {
  useHeaderEffect({ title: 'Impresión', description: 'Cola de tickets digitales y estado de impresión.' });

  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const load = async () => {
    try {
      setLoading(true);
      const res = await printService.listTickets();
      const list = res?.data || res?.tickets || [];
      setTickets(list.slice().reverse()); // newest first
    } catch (e) {
      setError(e.message || 'Error cargando tickets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    return tickets.filter(t => {
      const matchesText = !search || JSON.stringify(t).toLowerCase().includes(search.toLowerCase());
      const matchesType = typeFilter === 'all' || t.type === typeFilter;
      return matchesText && matchesType;
    });
  }, [tickets, search, typeFilter]);

  const markViewed = async (id) => {
    await printService.markTicketViewed(id);
    setTickets(prev => prev.map(t => t.id === id ? { ...t, viewed: true, viewedAt: new Date().toISOString() } : t));
  };

  const markCompleted = async (id) => {
    await printService.markTicketCompleted(id);
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status: 'completed', completedAt: new Date().toISOString() } : t));
  };

  const openPDF = async (t) => {
    try {
      await printService.openTicketPDF(t.id);
    } catch (e) {
      setError(e.message || 'No se pudo abrir el PDF');
    }
  };

  const printEscpos = async (t) => {
    try {
      const title = t.type === 'kitchen_order' ? `cocina-${t.data?.orderNumber || ''}`
        : t.type === 'order_receipt' ? `recibo-${t.data?.orderNumber || ''}`
        : t.type === 'payment_receipt' ? `pago-${t.data?.receiptNumber || ''}`
        : 'ticket';
      await printService.printTicketEscPos(t.id, title);
    } catch (e) {
      setError(e.message || 'No se pudo imprimir');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      {error && (
        <div className="p-3 rounded bg-red-100 text-red-700 text-sm">{error}</div>
      )}

      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2">
          <Search size={16} />
          <Input size="sm" placeholder="Buscar" value={search} onChange={e => setSearch(e.target.value)} className="w-64" />
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <Select size="sm" selectedKeys={[typeFilter]} onSelectionChange={keys => setTypeFilter(Array.from(keys)[0] || 'all')} className="w-52">
            <SelectItem key="all" value="all">Todos</SelectItem>
            <SelectItem key="kitchen_order">Cocina</SelectItem>
            <SelectItem key="order_receipt">Recibo de orden</SelectItem>
            <SelectItem key="payment_receipt">Recibo de pago</SelectItem>
          </Select>
        </div>
        <Button size="sm" startContent={<RefreshCcw size={16} />} onPress={load}>Actualizar</Button>
      </div>

      <Card>
        <CardBody>
          {loading ? (
            <div className="flex items-center justify-center py-10"><Spinner /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="py-2 pr-3">Fecha</th>
                    <th className="py-2 pr-3">Tipo</th>
                    <th className="py-2 pr-3">Orden/Mesa</th>
                    <th className="py-2 pr-3">Estado</th>
                    <th className="py-2 pr-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(t => (
                    <tr key={t.id} className="border-t border-gray-100">
                      <td className="py-2 pr-3">{new Date(t.createdAt || t.data?.timestamp || Date.now()).toLocaleString()}</td>
                      <td className="py-2 pr-3">
                        <Chip size="sm" color={t.type === 'kitchen_order' ? 'warning' : t.type === 'payment_receipt' ? 'success' : 'default'} variant="flat">
                          {t.type}
                        </Chip>
                      </td>
                      <td className="py-2 pr-3">
                        {t.type !== 'payment_receipt' && (
                          <span>Orden {t.data?.orderNumber} {t.data?.tableNumber ? `(Mesa ${t.data.tableNumber})` : ''}</span>
                        )}
                        {t.type === 'payment_receipt' && (
                          <span>Recibo {t.data?.receiptNumber} · Orden {t.data?.orderNumber}</span>
                        )}
                      </td>
                      <td className="py-2 pr-3">
                        <div className="flex items-center gap-2">
                          <Chip size="sm" color={t.viewed ? 'primary' : 'default'} variant="flat" startContent={<Eye size={14} />}>{t.viewed ? 'Visto' : 'Nuevo'}</Chip>
                          <Chip size="sm" color={t.status === 'completed' ? 'success' : 'warning'} variant="flat" startContent={t.status === 'completed' ? <CheckCircle2 size={14} /> : <XCircle size={14} />}>{t.status === 'completed' ? 'Completado' : 'Pendiente'}</Chip>
                        </div>
                      </td>
                      <td className="py-2 pr-3">
                        <div className="flex gap-2 justify-end">
                          {!t.viewed && <Button size="sm" variant="flat" startContent={<Eye size={14} />} onPress={() => markViewed(t.id)}>Marcar visto</Button>}
                          {t.status !== 'completed' && <Button size="sm" variant="flat" startContent={<CheckCircle2 size={14} />} onPress={() => markCompleted(t.id)}>Completar</Button>}
                          <Button size="sm" variant="bordered" startContent={<FileText size={14} />} onPress={() => openPDF(t)}>PDF</Button>
                          <Button size="sm" startContent={<Printer size={14} />} onPress={() => printEscpos(t)}>Imprimir</Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-gray-500">No hay tickets</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}