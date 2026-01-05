import React from 'react';
import './DatabaseDiagram.css';

const DatabaseDiagram = () => {
  const tables = [
    {
      name: 'User',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'email', type: 'VARCHAR(100)', primary: false },
        { name: 'password', type: 'VARCHAR(255)', primary: false },
        { name: 'name', type: 'VARCHAR(100)', primary: false },
        { name: 'role', type: 'VARCHAR(20)', primary: false },
        { name: 'createdAt', type: 'DATETIME', primary: false }
      ],
      position: { top: '10%', left: '40%' },
      relationships: [
        { to: 'Cart', type: '1-to-many', label: 'has' },
        { to: 'Order', type: '1-to-many', label: 'places' }
      ]
    },
    {
      name: 'Book',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'title', type: 'VARCHAR(255)', primary: false },
        { name: 'author', type: 'VARCHAR(100)', primary: false },
        { name: 'price', type: 'DECIMAL(10,2)', primary: false },
        { name: 'salePrice', type: 'DECIMAL(10,2)', primary: false },
        { name: 'image', type: 'VARCHAR(500)', primary: false },
        { name: 'description', type: 'TEXT', primary: false },
        { name: 'stock', type: 'INT', primary: false },
        { name: 'isbn', type: 'VARCHAR(50)', primary: false },
        { name: 'category', type: 'VARCHAR(100)', primary: false },
        { name: 'publisher', type: 'VARCHAR(100)', primary: false },
        { name: 'createdAt', type: 'DATETIME', primary: false }
      ],
      position: { top: '10%', left: '5%' },
      relationships: [
        { to: 'Category', type: 'many-to-1', label: 'belongs to' },
        { to: 'Author', type: 'many-to-1', label: 'written by' },
        { to: 'Publisher', type: 'many-to-1', label: 'published by' },
        { to: 'CartItem', type: '1-to-many', label: 'in' },
        { to: 'OrderItem', type: '1-to-many', label: 'in' }
      ]
    },
    {
      name: 'Category',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'name', type: 'VARCHAR(100)', primary: false },
        { name: 'icon', type: 'VARCHAR(10)', primary: false }
      ],
      position: { top: '40%', left: '5%' },
      relationships: []
    },
    {
      name: 'Author',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'name', type: 'VARCHAR(100)', primary: false }
      ],
      position: { top: '40%', left: '25%' },
      relationships: []
    },
    {
      name: 'Publisher',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'name', type: 'VARCHAR(100)', primary: false }
      ],
      position: { top: '40%', left: '45%' },
      relationships: []
    },
    {
      name: 'Cart',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'userId', type: 'INT', primary: false, foreign: 'User.id' },
        { name: 'createdAt', type: 'DATETIME', primary: false }
      ],
      position: { top: '10%', left: '70%' },
      relationships: [
        { to: 'CartItem', type: '1-to-many', label: 'contains' }
      ]
    },
    {
      name: 'CartItem',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'cartId', type: 'INT', primary: false, foreign: 'Cart.id' },
        { name: 'bookId', type: 'INT', primary: false, foreign: 'Book.id' },
        { name: 'quantity', type: 'INT', primary: false },
        { name: 'price', type: 'DECIMAL(10,2)', primary: false }
      ],
      position: { top: '40%', left: '70%' },
      relationships: []
    },
    {
      name: 'Order',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'userId', type: 'INT', primary: false, foreign: 'User.id' },
        { name: 'totalPrice', type: 'DECIMAL(10,2)', primary: false },
        { name: 'status', type: 'VARCHAR(50)', primary: false },
        { name: 'createdAt', type: 'DATETIME', primary: false }
      ],
      position: { top: '70%', left: '40%' },
      relationships: [
        { to: 'OrderItem', type: '1-to-many', label: 'contains' }
      ]
    },
    {
      name: 'OrderItem',
      attributes: [
        { name: 'id', type: 'INT', primary: true },
        { name: 'orderId', type: 'INT', primary: false, foreign: 'Order.id' },
        { name: 'bookId', type: 'INT', primary: false, foreign: 'Book.id' },
        { name: 'quantity', type: 'INT', primary: false },
        { name: 'price', type: 'DECIMAL(10,2)', primary: false }
      ],
      position: { top: '70%', left: '70%' },
      relationships: []
    }
  ];

  return (
    <div className="database-diagram-page">
      <div className="diagram-header">
        <h1>Database Schema - Trương Định SHOP</h1>
        <p>Sơ đồ cơ sở dữ liệu hệ thống bán sách</p>
      </div>

      <div className="diagram-container">
        <svg className="relationships-svg" viewBox="0 0 1000 800">
          {/* Vẽ các đường kết nối */}
          {tables.map((table, index) => 
            table.relationships.map((rel, relIndex) => {
              const fromTable = table;
              const toTable = tables.find(t => t.name === rel.to);
              if (!toTable) return null;

              // Tính toán vị trí
              const fromX = (parseFloat(fromTable.position.left) / 100) * 1000;
              const fromY = (parseFloat(fromTable.position.top) / 100) * 800 + 50;
              const toX = (parseFloat(toTable.position.left) / 100) * 1000;
              const toY = (parseFloat(toTable.position.top) / 100) * 800 + 50;

              return (
                <g key={`${index}-${relIndex}`}>
                  <line
                    x1={fromX}
                    y1={fromY}
                    x2={toX}
                    y2={toY}
                    stroke="#666"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                  <text
                    x={(fromX + toX) / 2}
                    y={(fromY + toY) / 2 - 5}
                    fontSize="12"
                    fill="#333"
                    textAnchor="middle"
                    className="relationship-label"
                  >
                    {rel.label}
                  </text>
                </g>
              );
            })
          )}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#666" />
            </marker>
          </defs>
        </svg>

        {/* Hiển thị các bảng */}
        {tables.map((table, index) => (
          <div
            key={index}
            className="table-box"
            style={{
              top: table.position.top,
              left: table.position.left
            }}
          >
            <div className="table-header">
              <strong>{table.name}</strong>
            </div>
            <div className="table-attributes">
              {table.attributes.map((attr, attrIndex) => (
                <div
                  key={attrIndex}
                  className={`attribute ${attr.primary ? 'primary-key' : ''} ${attr.foreign ? 'foreign-key' : ''}`}
                >
                  <span className="attr-name">
                    {attr.primary && '🔑 '}
                    {attr.foreign && '🔗 '}
                    {attr.name}
                  </span>
                  <span className="attr-type">{attr.type}</span>
                  {attr.foreign && (
                    <span className="foreign-ref">→ {attr.foreign}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="diagram-legend">
        <h3>Chú thích:</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-key primary">🔑</span>
            <span>Primary Key</span>
          </div>
          <div className="legend-item">
            <span className="legend-key foreign">🔗</span>
            <span>Foreign Key</span>
          </div>
          <div className="legend-item">
            <span className="legend-line">━━━</span>
            <span>Relationship</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatabaseDiagram;

