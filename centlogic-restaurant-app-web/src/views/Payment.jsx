import { useEffect, useMemo, useState } from 'react';
import { Button, Card, CardBody, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Spinner } from '@heroui/react';
import paymentService from '../services/paymentService';
import printService from '../services/printService';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isChargeOpen, setIsChargeOpen] = useState(false);
  const [chargeLoading, setChargeLoading] = useState(false);
  const [chargeForm, setChargeForm] = useState({ orderId: '', amount: '', method: '', tip: '' });

  const [isRefundOpen, setIsRefundOpen] = useState(false);
  const [refundLoading, setRefundLoading] = useState(false);
  const [refundForm, setRefundForm] = useState({ paymentId: '', reason: '' });

  const [summary, setSummary] = useState(null);

  const load = async () => {
    setLoading(true); setError('');
    try {
      const [list, mth, sum] = await Promise.all([
        paymentService.getPayments(),
        paymentService.getPaymentMethods(),
        paymentService.getDailySummary({ date: new Date().toISOString().slice(0,10) })
      ]);
      setPayments(Array.isArray(list) ? list : list?.data || []);
      setMethods(mth?.data || mth || []);
      setSummary(sum?.data || sum || null);
    } catch (e) {
      setError(e.message || 'Error cargando pagos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const methodOptions = useMemo(() => {
    const arr = Array.isArray(methods) ? methods : methods?.data || [];
    return arr.map((m) => ({ key: m.key || m.id || m, label: m.label || m.name || String(m) }));
  }, [methods]);

  const handleCharge = async () => {
    setChargeLoading(true); setError('');
    try {
      const payload = {
        orderId: chargeForm.orderId,
        amount: Number(chargeForm.amount),
        method: chargeForm.method,
        tip: chargeForm.tip ? Number(chargeForm.tip) : 0
      };
      await paymentService.processPayment(payload);
      setIsChargeOpen(false);
      setChargeForm({ orderId: '', amount: '', method: '', tip: '' });
      await load();
    } catch (e) {
      setError(e.message || 'No se pudo procesar el pago');
    } finally {
      setChargeLoading(false);
    }
  };

  const handleRefund = async () => {
    setRefundLoading(true); setError('');
    try {
      await paymentService.refundPayment(refundForm.paymentId, { reason: refundForm.reason });
      setIsRefundOpen(false);
      setRefundForm({ paymentId: '', reason: '' });
      await load();
    } catch (e) {
      setError(e.message || 'No se pudo procesar el reembolso');
    } finally {
      setRefundLoading(false);
    }
  };

  const reprint = async (orderId) => {
    try {
      await printService.printOrderEscPos(orderId);
    } catch (e) {
      setError(e.message || 'Error al reimprimir');
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pagos</h1>
        <div className="flex gap-2">
          <Button onPress={() => setIsChargeOpen(true)} color="primary">Cobrar</Button>
          <Button onPress={load} variant="flat">Actualizar</Button>
        </div>
      </div>

      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Card><CardBody>
            <div className="text-sm opacity-80">Total del día</div>
            <div className="text-xl font-semibold">{new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(summary.total || 0)}</div>
          </CardBody></Card>
          <Card><CardBody>
            <div className="text-sm opacity-80">Transacciones</div>
            <div className="text-xl font-semibold">{summary.count || 0}</div>
          </CardBody></Card>
          <Card><CardBody>
            <div className="text-sm opacity-80">Propinas</div>
            <div className="text-xl font-semibold">{new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(summary.tips || 0)}</div>
          </CardBody></Card>
        </div>
      )}

      {error && <div className="text-red-500 text-sm">{error}</div>}

      {loading ? (
        <div className="flex justify-center items-center h-40"><Spinner /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {payments.map((p) => (
            <Card key={p._id} className="bg-content1">
              <CardBody>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-lg">Orden #{p.order?.orderNumber || p.orderId?.slice(-6) || 'N/A'}</h3>
                      <Chip color={p.status === 'completed' ? 'success' : p.status === 'refunded' ? 'warning' : 'default'} size="sm">
                        {p.status}
                      </Chip>
                    </div>
                    <p className="text-sm opacity-80 mt-1">Método: {p.method}</p>
                    <p className="text-sm">Monto: {new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(p.amount || 0)}</p>
                    {p.tipAmount ? <p className="text-sm">Propina: {new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(p.tipAmount)}</p> : null}
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <Button size="sm" variant="light" onPress={() => reprint(p.order?._id || p.orderId)}>Reimprimir</Button>
                    {p.status !== 'refunded' && <Button size="sm" variant="flat" onPress={() => { setRefundForm({ paymentId: p._id, reason: '' }); setIsRefundOpen(true); }}>Reembolsar</Button>}
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      {/* Cobrar */}
      <Modal isOpen={isChargeOpen} onOpenChange={setIsChargeOpen}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Cobrar pedido</ModalHeader>
              <ModalBody className="space-y-3">
                <Input label="ID de pedido" value={chargeForm.orderId} onChange={(e) => setChargeForm((f) => ({ ...f, orderId: e.target.value }))} />
                <Input type="number" label="Monto" value={chargeForm.amount} onChange={(e) => setChargeForm((f) => ({ ...f, amount: e.target.value }))} />
                <Select label="Método" selectedKeys={chargeForm.method ? [chargeForm.method] : []} onChange={(e) => setChargeForm((f) => ({ ...f, method: e.target.value }))}>
                  {methodOptions.map((m) => <SelectItem key={m.key}>{m.label}</SelectItem>)}
                </Select>
                <Input type="number" label="Propina (opcional)" value={chargeForm.tip} onChange={(e) => setChargeForm((f) => ({ ...f, tip: e.target.value }))} />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>Cancelar</Button>
                <Button color="primary" isLoading={chargeLoading} onPress={handleCharge}>Cobrar</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Reembolso */}
      <Modal isOpen={isRefundOpen} onOpenChange={setIsRefundOpen}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader>Reembolsar pago</ModalHeader>
              <ModalBody className="space-y-3">
                <Input isReadOnly label="ID de pago" value={refundForm.paymentId} />
                <Input label="Motivo (opcional)" value={refundForm.reason} onChange={(e) => setRefundForm((f) => ({ ...f, reason: e.target.value }))} />
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>Cancelar</Button>
                <Button color="warning" isLoading={refundLoading} onPress={handleRefund}>Reembolsar</Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}