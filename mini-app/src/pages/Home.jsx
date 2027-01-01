import { useState } from "react";
import AddButton from "../components/AddButton.jsx";
import Photo from "../components/Photo.jsx";
import Price from "../components/Price.jsx";
import StoryViewer from "../components/StoryViewer.jsx";

const discount = (p) => (p.oldPrice ? Math.floor((1 - p.newPrice / p.oldPrice) * 100) : 0);

export default function Home({ menu, userName, onOrder, onOpenProduct, onAdd }) {
  const [story, setStory] = useState(null);
  const stories = menu.products.slice(0, 10);
  const deals = menu.products
    .filter((p) => discount(p) > 0)
    .sort((a, b) => discount(b) - discount(a))
    .slice(0, 8);
  const star = menu.products[1] ?? menu.products[0];

  return (
    <main className="page home">
      <header className="hello">
        <p>Salom, {userName}! Xush kelibsiz</p>
        <strong>{menu.brandName}</strong>
      </header>

      <div className="stories">
        {stories.map((product, index) => (
          <button key={product.id} onClick={() => setStory(index)}>
            <span className="ring"><Photo size={160} product={product} /></span>
            {product.name}
          </button>
        ))}
      </div>

      <section className="hero">
        {star && <Photo size={900} product={star} className="hero-pic" />}
        <div className="hero-text">
          <h1>Bugun qaysi <em>pizzani yeymiz?</em></h1>
          <button className="primary" onClick={onOrder}>Yangi buyurtma berish</button>
        </div>
      </section>

      {deals.length > 0 && (
        <section className="deals">
          <h2>Chegirmalar</h2>
          <ul>
            {deals.map((product) => (
              <li key={product.id}>
                <button className="deal-open" onClick={() => onOpenProduct(product)}>
                  <Photo product={product} loading="lazy" />
                  <em>−{discount(product)}%</em>
                  <h3>{product.name}</h3>
                  <Price product={product} />
                </button>
                <AddButton product={product} onAdd={onAdd} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {story !== null && (
        <StoryViewer products={stories} startIndex={story} onClose={() => setStory(null)}
          onOpen={(product) => { setStory(null); onOpenProduct(product); }} />
      )}
    </main>
  );
}
