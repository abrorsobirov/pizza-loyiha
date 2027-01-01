import Icon from "./Icon.jsx";

export default function AddButton({ product, onAdd }) {
  return (
    <button className="round add" aria-label={`${product.name}: savatchaga qo'shish`}
      onClick={() => onAdd(product)}>
      <Icon name="plus" size={20} />
    </button>
  );
}
