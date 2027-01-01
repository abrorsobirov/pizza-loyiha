import { useState } from "react";
import StoryViewer from "../components/StoryViewer.jsx";

export default function Home({ menu, userName, onOrder, onOpenProduct }) {
  const [story, setStory] = useState(null);
  const products = menu.products.slice(0, 10);

  return (
    <main className="page">
      <header className="hello">
        <h1>Salom, {userName}!</h1>
        <p>{menu.brandName}ga xush kelibsiz</p>
      </header>

      <div className="stories">
        {products.map((product, index) => (
          <button key={product.id} onClick={() => setStory(index)}>
            <span><img src={product.imageUrl} alt="" /></span>
            {product.name}
          </button>
        ))}
      </div>

      <section className="hero">
        <div>
          <h2>Bugun qaysi pizzani yeymiz?</h2>
          <button className="primary" onClick={onOrder}>Yangi buyurtma berish</button>
        </div>
        <img src="/pizza/margarita.svg" alt="" />
      </section>

      {story !== null && (
        <StoryViewer products={products} startIndex={story} onClose={() => setStory(null)}
          onOpen={(product) => { setStory(null); onOpenProduct(product); }} />
      )}
    </main>
  );
}
