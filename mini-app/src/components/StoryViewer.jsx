import { useEffect, useRef, useState } from "react";
import { onBack } from "../lib.js";
import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";
import Price from "./Price.jsx";

export default function StoryViewer({ products, startIndex, onClose, onOpen }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(startIndex);
  const product = products[index];

  const next = () => (index + 1 < products.length ? setIndex(index + 1) : onClose());
  const previous = () => setIndex(Math.max(0, index - 1));

  useEffect(() => {
    ref.current.showModal();
    return onBack(onClose);
  }, []);

  return (
    <dialog ref={ref} className="story" aria-label="Hikoyalar" onClose={onClose}>
      <div className="story-bars">
        {products.map((item, i) => (
          <i key={item.id} className={i < index ? "done" : i === index ? "now" : ""}>
            {i === index && <b onAnimationEnd={next} />}
          </i>
        ))}
      </div>
      <button className="story-zone left" aria-label="Oldingisi" onClick={previous} />
      <button className="story-zone right" aria-label="Keyingisi" onClick={next} />
      <button className="round close" aria-label="Yopish" onClick={onClose}>
        <Icon name="close" size={20} />
      </button>
      <Photo size={900} key={product.id} product={product} className="story-photo" />
      <h2>{product.name}</h2>
      <Price product={product} />
      <button className="primary" onClick={() => onOpen(product)}>Batafsil ko'rish</button>
    </dialog>
  );
}
