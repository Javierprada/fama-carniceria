import React from 'react';
import '../styles/Header.css';

export function Header({
  shopName,
  searchQuery,
  onSearchChange,
  deliveryMode,
  onDeliveryChange,
}) {
  return (
    <header className="hdr-bar">
      <div className="hdr-inner">
        <div className="hdr-topRow">
          <div className="hdr-brand">
            <div className="hdr-logoMark" aria-hidden="true">F&C</div>
            <div className="hdr-brandText">
              <h1 className="hdr-title">{shopName}</h1>
              <span className="hdr-subtitle">Carnicería y fama san isidro</span>
            </div>
          </div>

          <div className="hdr-deliveryToggle" role="group" aria-label="Tipo de entrega">
            <button
              type="button"
              className={`hdr-deliveryBtn ${deliveryMode === 'domicilio' ? 'hdr-deliveryBtn--active' : ''}`}
              onClick={() => onDeliveryChange('domicilio')}
            >
              Domicilio +$2.000
            </button>
            <button
              type="button"
              className={`hdr-deliveryBtn ${deliveryMode === 'local' ? 'hdr-deliveryBtn--active' : ''}`}
              onClick={() => onDeliveryChange('local')}
            >
              Recoger $0
            </button>
          </div>
        </div>

        <div className="hdr-searchWrap">
          <svg
            className="hdr-searchIcon"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            className="hdr-searchInput"
            placeholder="Buscar churrasco, pechuga, queso, arepas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Buscar productos"
          />
          {searchQuery && (
            <button
              type="button"
              className="hdr-searchClear"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </header>
  );
}