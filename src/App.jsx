import React, { useState, useMemo } from 'react';
import './App.css'
import { SHOP_NAME, DELIVERY_FEE, CATEGORIES, PRODUCTS } from './data/products.js';
import { calculateWeightPrice } from './componentes/utils/format.js';
import { Header } from './componentes/Header';
import { CategoryNav } from './componentes/CategoryNav';
import { ProductCard } from './componentes/ProductCard';
import { CartPanel } from './componentes/CartPanel';
import { NequiCheckoutModal } from './componentes/NequiCheckoutModal';


export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [deliveryMode, setDeliveryMode] = useState('domicilio');
  const [cartItems, setCartItems] = useState([]);
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts = { Todos: PRODUCTS.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = PRODUCTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'Todos' || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleAddToCart = (newItem) => {
    const key = `${newItem.productId}-${newItem.stepConfig.unit || newItem.stepConfig.variantLabel || 'std'}-${newItem.molida ? 'molida' : 'entero'}`;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex === -1) {
        return [...prev, { ...newItem, key }];
      }

      const updated = [...prev];
      const existing = { ...updated[existingIndex] };
      const nextQty = Number((existing.stepConfig.qty + newItem.stepConfig.qty).toFixed(2));
      const nextStepConfig = { ...existing.stepConfig, qty: nextQty };

      if (nextStepConfig.mode === 'weight') {
        existing.presentationLabel = `${nextQty} ${nextStepConfig.unit}`;
        existing.subtotal = calculateWeightPrice(
          nextStepConfig.pricePerLb,
          nextStepConfig.unit,
          nextQty
        );
      } else {
        existing.presentationLabel = `${nextQty} × ${nextStepConfig.variantLabel}`;
        existing.subtotal = nextStepConfig.unitPrice * nextQty;
      }

      existing.stepConfig = nextStepConfig;
      updated[existingIndex] = existing;
      return updated;
    });
  };

  const handleUpdateQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const cfg = item.stepConfig;

          if (cfg.mode === 'weight') {
            const step = cfg.unit === 'g' ? 250 : 0.5;
            const nextQty = Number((cfg.qty + delta * step).toFixed(2));
            if (nextQty <= 0) return null;
            return {
              ...item,
              presentationLabel: `${nextQty} ${cfg.unit}`,
              subtotal: calculateWeightPrice(cfg.pricePerLb, cfg.unit, nextQty),
              stepConfig: { ...cfg, qty: nextQty },
            };
          } else {
            const nextQty = cfg.qty + delta;
            if (nextQty <= 0) return null;
            return {
              ...item,
              presentationLabel: `${nextQty} × ${cfg.variantLabel}`,
              subtotal: cfg.unitPrice * nextQty,
              stepConfig: { ...cfg, qty: nextQty },
            };
          }
        })
        .filter(Boolean)
    );
  };

  const handleRemoveItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.subtotal, 0),
    [cartItems]
  );
  const deliveryCost = deliveryMode === 'domicilio' && cartItems.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryCost;

  return (
    <div className="app-shell">
      <Header
        shopName={SHOP_NAME}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        deliveryMode={deliveryMode}
        onDeliveryChange={setDeliveryMode}
      />

      <main className="app-container">
        <CategoryNav
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          categoryCounts={categoryCounts}
          cartCount={cartItems.length}
          cartTotal={total}
          onOpenMobileCart={() => setIsMobileCartOpen(true)}
        />

        <div className="app-layout">
          <section>
            <div className="app-catalogHead">
              <h2 className="app-catalogTitle">
                {activeCategory === 'Todos' ? 'Catálogo completo' : activeCategory}
              </h2>
              <span className="app-catalogCount">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'producto' : 'productos'}
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="app-emptyState">
                <h3 className="app-emptyTitle">No encontramos productos</h3>
                <p className="app-emptyText">
                  Intenta con otro término de búsqueda o cambia la categoría seleccionada.
                </p>
              </div>
            ) : (
              <div className="pcard-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </section>

          <aside className="cartdrawer-desktopWrap">
            <CartPanel
              items={cartItems}
              deliveryMode={deliveryMode}
              subtotal={subtotal}
              deliveryCost={deliveryCost}
              total={total}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onOpenCheckout={() => setIsCheckoutOpen(true)}
            />
          </aside>
        </div>
      </main>

      {isMobileCartOpen && (
        <div
          className="cartdrawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMobileCartOpen(false);
          }}
        >
          <CartPanel
            items={cartItems}
            deliveryMode={deliveryMode}
            subtotal={subtotal}
            deliveryCost={deliveryCost}
            total={total}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onOpenCheckout={() => {
              setIsMobileCartOpen(false);
              setIsCheckoutOpen(true);
            }}
            onCloseMobile={() => setIsMobileCartOpen(false)}
          />
        </div>
      )}

      {isCheckoutOpen && (
        <NequiCheckoutModal
          shopName={SHOP_NAME}
          items={cartItems}
          deliveryMode={deliveryMode}
          subtotal={subtotal}
          deliveryCost={deliveryCost}
          total={total}
          onClose={() => setIsCheckoutOpen(false)}
        />
      )}
    </div>
  );
}
