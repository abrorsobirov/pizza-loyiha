import { useState } from "react";
import Icon from "../components/Icon.jsx";
import Price from "../components/Price.jsx";

const ALL = "Barchasi";

export default function Catalog({ products, onOpen, onAdd }) {
  const [category, setCategory] = useState(ALL);
  const categories = [ALL, ...new Set(products.map((p) => p.category))];
  const visible = category === ALL ? products : products.filter((p) => p.category === category);

  return (
    <main className="page">
      <h1>Katalog</h1>
      <div className="tags">
        {categories.map((name) => (
          <button key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>
            {name}
          </button>
        ))}
      </div>
      {products.length === 0 && <p className="empty">Menyu hozircha bo'sh. Keyinroq kirib ko'ring.</p>}
      <div className="grid">
        {visible.map((product) => (
          <article key={product.id} className="card">
            <button className="card-open" onClick={() => onOpen(product)}>
              <img src={product.imageUrl} alt="" loading="lazy" />
              <h2>{product.name}</h2>
              <Price product={product} />
            </button>
            <button className="round add" aria-label={`${product.name}: savatchaga qo'shish`}
              onClick={() => onAdd(product)}>
              <Icon name="plus" size={20} />
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
