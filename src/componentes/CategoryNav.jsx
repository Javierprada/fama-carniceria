import React from 'react';
import { CATEGORIES } from '../data/products';
import { formatCOP } from './utils/format';
import '../styles/CategoryNav.css';

export function CategoryNav({
  activeCategory,
  onSelectCategory,
  categoryCounts,
  cartCount,
  cartTotal,
  onOpenMobileCart,
}) {
  return (
    <>
      <nav className="catnav-desktop" aria-label="Categorías de productos">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`catnav-pill ${activeCategory === cat ? 'catnav-pill--active' : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            <span>{cat}</span>
            <span className="catnav-pillCount">{categoryCounts[cat] || 0}</span>
          </button>
        ))}
      </nav>

      <div className="catnav-mobileDock">
        <nav className="catnav-mobileScroll" aria-label="Categorías rápidas">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`catnav-pill ${activeCategory === cat ? 'catnav-pill--active' : ''}`}
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="catnav-mobileCartBtn"
          onClick={onOpenMobileCart}
        >
          <span className="catnav-mobileCartLeft">
            <span className="catnav-mobileCartBadge">{cartCount}</span>
            <span>Ver pedido</span>
          </span>
          <span className="catnav-mobileCartTotal">{formatCOP(cartTotal)} COP</span>
        </button>
      </div>
    </>
  );
}