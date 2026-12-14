import React from 'react';
import { formatCOP } from './utils/format';
import '../styles/CartPanel.css';

export function CartPanel({
  items,
  deliveryMode,
  subtotal,
  deliveryCost,
  total,
  onUpdateQty,
  onRemoveItem,
  onOpenCheckout,
  onCloseMobile,
}) {
  return (
    <div className="cartdrawer-panel">
      <div className="cartdrawer-header">
        <div className="cartdrawer-titleGroup">
          <h2 className="cartdrawer-title">Tu pedido</h2>
          <span className="cartdrawer-count">{items.length} ítems</span>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            className="cartdrawer-closeBtn"
            onClick={onCloseMobile}
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        )}
      </div>

      <div className="cartdrawer-deliveryBanner">
        <span>{deliveryMode === 'domicilio' ? 'Entrega a domicilio' : 'Recoger en local'}</span>
        <span className="cartdrawer-deliveryFeeTag">
          {deliveryMode === 'domicilio' ? '+$2.000 COP' : '$0 COP'}
        </span>
      </div>

      <div className="cartdrawer-items">
        {items.length === 0 ? (
          <div className="cartdrawer-empty">
            Aún no tienes productos en tu pedido. Selecciona cortes, pollo, quesos o arepas para empezar.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.key} className="cartdrawer-item">
              <div className="cartdrawer-itemTop">
                <div className="cartdrawer-itemInfo">
                  <span className="cartdrawer-itemName">{item.name}</span>
                  <span className="cartdrawer-itemMeta">{item.presentationLabel}</span>
                  {item.molida && (
                    <span className="cartdrawer-molidaBadge">Con servicio de molida</span>
                  )}
                </div>
                <button
                  type="button"
                  className="cartdrawer-removeBtn"
                  onClick={() => onRemoveItem(item.key)}
                  aria-label={`Eliminar ${item.name}`}
                >
                  ×
                </button>
              </div>

              <div className="cartdrawer-itemBottom">
                <div className="cartdrawer-miniStepper">
                  <button
                    type="button"
                    className="cartdrawer-miniBtn"
                    onClick={() => onUpdateQty(item.key, -1)}
                    aria-label="Disminuir"
                  >
                    −
                  </button>
                  <span className="cartdrawer-miniVal">
                    {item.stepConfig.mode === 'weight'
                      ? `${item.stepConfig.qty} ${item.stepConfig.unit}`
                      : `${item.stepConfig.qty} und`}
                  </span>
                  <button
                    type="button"
                    className="cartdrawer-miniBtn"
                    onClick={() => onUpdateQty(item.key, 1)}
                    aria-label="Aumentar"
                  >
                    +
                  </button>
                </div>
                <span className="cartdrawer-itemSubtotal">{formatCOP(item.subtotal)}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cartdrawer-summary">
        <div className="cartdrawer-row">
          <span>Subtotal productos</span>
          <span>{formatCOP(subtotal)} COP</span>
        </div>
        <div className="cartdrawer-row">
          <span>Cobertura / domicilio</span>
          <span>{formatCOP(deliveryCost)} COP</span>
        </div>
        <div className="cartdrawer-row cartdrawer-row--total">
          <span>Total a pagar</span>
          <span>{formatCOP(total)} COP</span>
        </div>
        <button
          type="button"
          className="cartdrawer-checkoutBtn"
          disabled={items.length === 0}
          onClick={onOpenCheckout}
        >
          Finalizar pedido y pagar con Nequi
        </button>
      </div>
    </div>
  );
}