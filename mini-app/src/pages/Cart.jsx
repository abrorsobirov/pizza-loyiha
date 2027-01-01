import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Photo from "../components/Photo.jsx";
import Stepper from "../components/Stepper.jsx";
import { api, getPoint, inTelegram, sum } from "../lib.js";

export default function Cart({ menu, cart, setQuantity, cola, setCola, profile, onCatalog, onOrdered, onMenuChanged }) {
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState("");
  const [point, setPoint] = useState(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  // Saqlangan ma'lumot keyinroq kelsa, bo'sh maydonlarni to'ldiradi
  useEffect(() => {
    setName((value) => value || profile.name);
    setPhone((value) => value || profile.phone);
  }, [profile]);

  const lines = menu.products.filter((p) => cart[p.id]);
  const total =
    lines.reduce((acc, p) => acc + p.newPrice * cart[p.id], 0) + (cola ? menu.cola.price : 0);

  if (lines.length === 0) {
    return (
      <main className="page">
        <h1>Savatcha</h1>
        <div className="empty">
          <p>Savatchangiz hali bo'sh.</p>
          <button className="primary" onClick={onCatalog}>Menyuni ochish</button>
        </div>
      </main>
    );
  }

  const locate = async () => {
    setError("");
    setBusy("location");
    try {
      setPoint(await getPoint());
    } catch (e) {
      setError(e.message);
    }
    setBusy("");
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!inTelegram) return setError("Buyurtma berish uchun ilovani Telegram bot orqali oching");
    if (!point && address.trim().length < 5) return setError("Manzilni yozing yoki lokatsiyani yuboring");
    setBusy("order");
    try {
      await api("/orders", {
        body: {
          items: lines.map((p) => ({ productId: p.id, quantity: cart[p.id] })),
          cola,
          name,
          phone,
          location: { address, ...point },
        },
      });
      onOrdered({ name, phone });
    } catch (e) {
      setError(e.message);
      setBusy("");
      if (e.code === "MENU_CHANGED") onMenuChanged();
    }
  };

  return (
    <main className="page">
      <h1>Savatcha</h1>
      <ul className="lines">
        {lines.map((p) => (
          <li key={p.id}>
            <Photo size={160} product={p} />
            <div>
              <h2>{p.name}</h2>
              <span>{sum(p.newPrice * cart[p.id])}</span>
            </div>
            <Stepper name={p.name} quantity={cart[p.id]} max={menu.maxQuantity}
              onChange={(quantity) => setQuantity(p.id, quantity)} />
          </li>
        ))}
      </ul>

      <label className="upsell">
        <span>
          Bunga qo'shimcha ravishda <b>{menu.cola.name}</b>ni atigi <b>{sum(menu.cola.price)}</b>ga qo'shasizmi?
        </span>
        <input type="checkbox" role="switch" checked={cola} onChange={(e) => setCola(e.target.checked)} />
      </label>

      <form onSubmit={submit}>
        <h2>Yetkazish</h2>
        <label>
          Ismingiz
          <input required minLength={2} maxLength={80} autoComplete="name" value={name}
            onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Telefon raqamingiz
          <input required type="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone}
            onChange={(e) => setPhone(e.target.value)} />
        </label>
        <label>
          Manzil
          <textarea rows={2} maxLength={300} placeholder="Ko'cha, uy, xonadon" value={address}
            onChange={(e) => setAddress(e.target.value)} />
        </label>
        <button type="button" className={`secondary ${point ? "ok" : ""}`} disabled={Boolean(busy)} onClick={locate}>
          <Icon name={point ? "check" : "pin"} size={20} />
          {busy === "location" ? "Aniqlanmoqda…" : point ? "Lokatsiya qo'shildi" : "Lokatsiyamni yuborish"}
        </button>

        <div className="total"><span>Jami</span><b>{sum(total)}</b></div>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary" disabled={Boolean(busy)}>
          {busy === "order" ? "Yuborilmoqda…" : "Buyurtmani tasdiqlash"}
        </button>
      </form>
    </main>
  );
}
