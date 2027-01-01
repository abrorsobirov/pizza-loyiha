import Icon from "./Icon.jsx";

export default function Stepper({ name, quantity, max, onChange }) {
  return (
    <div className="stepper">
      <button aria-label={`${name}: kamaytirish`} onClick={() => onChange(quantity - 1)}>
        <Icon name="minus" size={18} />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button aria-label={`${name}: ko'paytirish`} disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}>
        <Icon name="plus" size={18} />
      </button>
    </div>
  );
}
