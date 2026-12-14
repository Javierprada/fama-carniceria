import React, { useState } from 'react';
import { NEQUI_PHONE, WHATSAPP_NUMBER, NEQUI_QR_IMAGE } from '../data/products';
import { formatCOP } from './utils/format';
import '../styles/NequiCheckoutModal.css';

export function NequiCheckoutModal({
  shopName,
  items,
  deliveryMode,
  subtotal,
  deliveryCost,
  total,
  onClose,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [whatsappPreview, setWhatsappPreview] = useState('');

  const handleCopyNumber = () => {
    const cleanNumber = NEQUI_PHONE.replace(/\s+/g, '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cleanNumber).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `*NUEVO PEDIDO — ${shopName}*`,
      `Cliente: ${customerName.trim() || 'Por confirmar'}`,
      `Teléfono: ${customerPhone.trim() || 'Por confirmar'}`,
      `Entrega: ${
        deliveryMode === 'domicilio'
          ? `Domicilio (${customerAddress.trim() || 'Dirección por confirmar'})`
          : 'Recoger en local'
      }`,
      '',
      '*Detalle del pedido:*',
      ...items.map((item) => {
        const molidaText = item.molida ? ' [Con servicio de molida]' : '';
        return `• ${item.name} (${item.presentationLabel})${molidaText}: ${formatCOP(item.subtotal)}`;
      }),
      '',
      `Subtotal: ${formatCOP(subtotal)} COP`,
      `Domicilio: ${formatCOP(deliveryCost)} COP`,
      `*TOTAL A PAGAR (Nequi): ${formatCOP(total)} COP*`,
      '',
      'Adjunto comprobante de transferencia Nequi.',
    ];
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    const message = buildWhatsAppMessage();
    setWhatsappPreview(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="nequiModal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nequi-modal-title"
    >
      <div className="nequiModal-dialog">
        <div className="nequiModal-header">
          <h2 id="nequi-modal-title" className="nequiModal-title">Pago manual con Nequi</h2>
          <button
            type="button"
            className="nequiModal-closeBtn"
            onClick={onClose}
            aria-label="Cerrar modal"
          >
            ×
          </button>
        </div>

        <div className="nequiModal-body">
          <div className="nequiModal-totalBox">
            <div className="nequiModal-totalMeta">
              <span className="nequiModal-totalLabel">Total a transferir</span>
              <span className="nequiModal-totalSub">
                {items.length} ítems •{' '}
                {deliveryMode === 'domicilio' ? 'Domicilio incluido' : 'Recoger en local'}
              </span>
            </div>
            <span className="nequiModal-totalAmount">{formatCOP(total)} COP</span>
          </div>

          <div className="nequiModal-form">
            <div className="nequiModal-field">
              <label className="nequiModal-label" htmlFor="cust-name">Nombre completo</label>
              <input
                id="cust-name"
                type="text"
                className="nequiModal-input"
                placeholder="Ej. Camilo Restrepo"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>

            {deliveryMode === 'domicilio' && (
              <div className="nequiModal-field">
                <label className="nequiModal-label" htmlFor="cust-address">Dirección de entrega</label>
                <input
                  id="cust-address"
                  type="text"
                  className="nequiModal-input"
                  placeholder="Ej. Calle 45 # 23-18, Barrio El Poblado"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                />
              </div>
            )}

            <div className="nequiModal-field">
              <label className="nequiModal-label" htmlFor="cust-phone">Teléfono / WhatsApp</label>
              <input
                id="cust-phone"
                type="tel"
                className="nequiModal-input"
                placeholder="Ej. 300 123 4567"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="nequiModal-transferCard">
            <div className="nequiModal-numberRow">
              <div className="nequiModal-numberInfo">
                <span className="nequiModal-numberCaption">Celular Nequi del negocio</span>
                <span className="nequiModal-numberValue">{NEQUI_PHONE}</span>
              </div>
              <button
                type="button"
                className={`nequiModal-copyBtn ${copied ? 'nequiModal-copyBtn--copied' : ''}`}
                onClick={handleCopyNumber}
              >
                {copied ? '¡Copiado!' : 'Copiar número'}
              </button>
            </div>

            <div className="nequiModal-qrBox">
              <div className="nequiModal-qrImgWrap">
                <img
                  className="nequiModal-qrImg"
                  src={NEQUI_QR_IMAGE}
                  alt="Código QR de Nequi"
                />
              </div>
              <p className="nequiModal-qrNote">
                Escanea el código QR desde tu app Nequi o copia el número celular para transferir el monto exacto.
              </p>
            </div>
          </div>

          <p className="nequiModal-instruction">
            Una vez realizada la transferencia, presiona el botón verde para enviar tu pedido y adjuntar el comprobante por WhatsApp.
          </p>

          <button
            type="button"
            className="nequiModal-whatsappBtn"
            onClick={handleSendWhatsApp}
          >
            Enviar pedido por WhatsApp
          </button>

          {whatsappPreview && (
            <div className="nequiModal-previewBox">{whatsappPreview}</div>
          )}
        </div>
      </div>
    </div>
  );
}