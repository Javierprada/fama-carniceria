import React, { useState, useMemo } from 'react';
import { formatCOP, calculateWeightPrice } from './utils/format';
import '../styles/ProductCard.css';

export function ProductCard({ product, onAddToCart }) {
  const [unit, setUnit] = useState('lb');
  const [weightQty, setWeightQty] = useState(1);
  const [molida, setMolida] = useState(false);
  const [cheeseType, setCheeseType] = useState('bloque');
  const [unitQty, setUnitQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleUnitChange = (nextUnit) => {
    setUnit(nextUnit);
    setWeightQty(nextUnit === 'g' ? 500 : 1);
  };

  const stepWeight = (delta) => {
    if (unit === 'g') {
      setWeightQty((prev) => Math.max(250, prev + delta * 250));
    } else {
      setWeightQty((prev) => Math.max(0.5, Number((prev + delta * 0.5).toFixed(1))));
    }
  };

  const stepUnitQty = (delta) => {
    setUnitQty((prev) => Math.max(1, prev + delta));
  };

  const currentPrice = useMemo(() => {
    if (product.type === 'weight') {
      return calculateWeightPrice(product.pricePerLb, unit, weightQty);
    }
    if (product.type === 'cheese') {
      return product.variants[cheeseType].price * unitQty;
    }
    return product.unitPrice * unitQty;
  }, [product, unit, weightQty, cheeseType, unitQty]);

  const handleAdd = () => {
    let presentationLabel = '';
    let stepConfig = { mode: 'unit', qty: unitQty, unitPrice: product.unitPrice };

    if (product.type === 'weight') {
      presentationLabel = `${weightQty} ${unit}`;
      stepConfig = {
        mode: 'weight',
        unit,
        qty: weightQty,
        pricePerLb: product.pricePerLb,
      };
    } else if (product.type === 'cheese') {
      const variant = product.variants[cheeseType];
      presentationLabel = `${unitQty} × ${variant.label}`;
      stepConfig = {
        mode: 'unit',
        qty: unitQty,
        unitPrice: variant.price,
        variantLabel: variant.label,
      };
    } else {
      presentationLabel = `${unitQty} × ${product.packLabel}`;
      stepConfig = {
        mode: 'unit',
        qty: unitQty,
        unitPrice: product.unitPrice,
        variantLabel: product.packLabel,
      };
    }

    onAddToCart({
      productId: product.id,
      name: product.name,
      category: product.category,
      presentationLabel,
      molida: product.allowsMolida ? molida : false,
      subtotal: currentPrice,
      stepConfig,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  };

  const baseBadgeText =
    product.type === 'weight'
      ? `${formatCOP(product.pricePerLb)} / lb`
      : product.type === 'cheese'
      ? `Desde ${formatCOP(product.variants.porcionado.price)}`
      : formatCOP(product.unitPrice);

  return (
    <article className="pcard-card">
      <div className="pcard-media">
        <img className="pcard-img" src={product.image} alt={product.name} loading="lazy" />
        <div className="pcard-mediaScrim" aria-hidden="true" />
        <span className="pcard-catBadge">{product.category}</span>
        <span className="pcard-basePriceBadge">{baseBadgeText}</span>
      </div>

      <div className="pcard-body">
        <div className="pcard-head">
          <h2 className="pcard-title">{product.name}</h2>
          <p className="pcard-desc">{product.description}</p>
        </div>

        <div className="pcard-controls">
          {product.type === 'weight' && (
            <>
              <div className="pcard-unitTabs" role="group" aria-label="Unidad de medida">
                {['lb', 'kg', 'g'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    className={`pcard-unitBtn ${unit === u ? 'pcard-unitBtn--active' : ''}`}
                    onClick={() => handleUnitChange(u)}
                  >
                    {u === 'lb' ? 'Libras' : u === 'kg' ? 'Kilos' : 'Gramos'}
                  </button>
                ))}
              </div>

              <div className="pcard-qtyRow">
                <span className="pcard-qtyLabel">Peso exacto</span>
                <div className="pcard-stepper">
                  <button
                    type="button"
                    className="pcard-stepBtn"
                    onClick={() => stepWeight(-1)}
                    aria-label="Reducir peso"
                  >
                    −
                  </button>
                  <span className="pcard-stepValue">{weightQty} {unit}</span>
                  <button
                    type="button"
                    className="pcard-stepBtn"
                    onClick={() => stepWeight(1)}
                    aria-label="Aumentar peso"
                  >
                    +
                  </button>
                </div>
              </div>

              {product.allowsMolida && (
                <label className={`pcard-molidaToggle ${molida ? 'pcard-molidaToggle--active' : ''}`}>
                  <span className="pcard-molidaLeft">
                    <input
                      type="checkbox"
                      className="pcard-molidaCheck"
                      checked={molida}
                      onChange={(e) => setMolida(e.target.checked)}
                    />
                    <span>¿Desea servicio de molida?</span>
                  </span>
                  <span className="pcard-molidaTag">{molida ? 'Con molida' : 'Sin costo'}</span>
                </label>
              )}
            </>
          )}

          {product.type === 'cheese' && (
            <>
              <div className="pcard-unitTabs" role="group" aria-label="Presentación del queso">
                <button
                  type="button"
                  className={`pcard-unitBtn ${cheeseType === 'bloque' ? 'pcard-unitBtn--active' : ''}`}
                  onClick={() => setCheeseType('bloque')}
                >
                  Bloque entero
                </button>
                <button
                  type="button"
                  className={`pcard-unitBtn ${cheeseType === 'porcionado' ? 'pcard-unitBtn--active' : ''}`}
                  onClick={() => setCheeseType('porcionado')}
                >
                  Porcionado
                </button>
              </div>

              <div className="pcard-qtyRow">
                <span className="pcard-qtyLabel">{product.variants[cheeseType].label}</span>
                <div className="pcard-stepper">
                  <button type="button" className="pcard-stepBtn" onClick={() => stepUnitQty(-1)} aria-label="Menos">−</button>
                  <span className="pcard-stepValue">{unitQty} und</span>
                  <button type="button" className="pcard-stepBtn" onClick={() => stepUnitQty(1)} aria-label="Más">+</button>
                </div>
              </div>
            </>
          )}

          {product.type === 'unit' && (
            <>
              <div className="pcard-packTag">
                <span>Presentación</span>
                <strong>{product.packLabel}</strong>
              </div>

              <div className="pcard-qtyRow">
                <span className="pcard-qtyLabel">Cantidad</span>
                <div className="pcard-stepper">
                  <button type="button" className="pcard-stepBtn" onClick={() => stepUnitQty(-1)} aria-label="Menos">−</button>
                  <span className="pcard-stepValue">{unitQty} und</span>
                  <button type="button" className="pcard-stepBtn" onClick={() => stepUnitQty(1)} aria-label="Más">+</button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="pcard-footer">
          <div className="pcard-priceWrap">
            <span className="pcard-priceCaption">Precio calculado</span>
            <span className="pcard-livePrice">{formatCOP(currentPrice)}</span>
          </div>
          <button
            type="button"
            className={`pcard-addBtn ${justAdded ? 'pcard-addBtn--added' : ''}`}
            onClick={handleAdd}
          >
            {justAdded ? '¡Agregado!' : 'Agregar'}
          </button>
        </div>
      </div>
    </article>
  );
}