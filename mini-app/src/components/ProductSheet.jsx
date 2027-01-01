import { useEffect, useRef } from "react";
import { ingredients, onBack, sum } from "../lib.js";
import Icon from "./Icon.jsx";
import Photo from "./Photo.jsx";
import Price from "./Price.jsx";

export default function ProductSheet({ product, onClose, onAdd }) {
  const ref = useRef(null);

  useEffect(() => {
    ref.current.showModal();
    return onBack(onClose);
  }, []);

  return (
    <dialog ref={ref} className="sheet" aria-label={product.name} onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}>
      <div className="sheet-body">
        <button className="round close" aria-label="Yopish" onClick={onClose}>
          <Icon name="close" size={20} />
        </button>
        <Photo size={900} product={product} className="sheet-photo" alt={product.name} />
        <div className="sheet-head">
          <h2>{product.name}</h2>
          <Price product={product} />
        </div>
        <h3>Tarkibi</h3>
        <ul className="ingredients">
          {ingredients(product.description).map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <div className="sheet-cta">
          <button className="primary" onClick={() => onAdd(product)}>
            Savatchaga qo'shish — {sum(product.newPrice)}
          </button>
        </div>
      </div>
    </dialog>
  );
}
