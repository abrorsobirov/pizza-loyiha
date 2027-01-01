import { useState } from "react";
import AddButton from "../components/AddButton.jsx";
import Photo from "../components/Photo.jsx";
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
      <div className="menu">
        {visible.map((product) => (
          <article key={product.id} className="card">
            <button className="card-open" onClick={() => onOpen(product)}>
              <Photo product={product} loading="lazy" />
              <span className="card-text">
                <h2>{product.name}</h2>
                <span className="card-desc">{product.description}</span>
                <Price product={product} />
              </span>
            </button>
            <AddButton product={product} onAdd={onAdd} />
          </article>
        ))}
      </div>
    </main>
  );
}
