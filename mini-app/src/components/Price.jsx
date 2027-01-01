import { sum } from "../lib.js";

export default function Price({ product }) {
  return (
    <span className="price">
      {product.oldPrice && <s>{sum(product.oldPrice)}</s>}
      <b>{sum(product.newPrice)}</b>
    </span>
  );
}
