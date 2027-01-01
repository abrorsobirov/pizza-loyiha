import { useEffect, useState } from "react";
import { api, inTelegram, sum } from "../lib.js";

const status = { kutilmoqda: "Kutilmoqda", yetkazildi: "Yetkazildi" };
const date = (value) =>
  new Date(value).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function Profile({ profile, onRepeat }) {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!inTelegram) return setError("Buyurtmalar tarixini ko'rish uchun ilovani Telegram bot orqali oching");
    api("/orders").then(setOrders, (e) => setError(e.message));
  }, []);

  return (
    <main className="page">
      <h1>{profile.name || "Profil"}</h1>
      {profile.phone && <p className="muted">{profile.phone}</p>}
      <h2 className="section">📜 Mening buyurtmalarim</h2>
      {error && <p className="empty">{error}</p>}
      {!error && !orders && <p className="empty">Yuklanmoqda…</p>}
      {orders?.length === 0 && <p className="empty">Siz hali buyurtma bermagansiz.</p>}
      <ul className="orders">
        {orders?.map((order) => (
          <li key={order.id}>
            <div className="row">
              <time dateTime={order.createdAt}>{date(order.createdAt)}</time>
              <span className={`status ${order.status}`}>{status[order.status]}</span>
            </div>
            <p>{order.items.map((i) => `${i.name} × ${i.quantity}`).join(", ")}</p>
            <div className="row">
              <b>{sum(order.total)}</b>
              <button className="link" onClick={() => onRepeat(order)}>Yana shundan buyurtma qilish</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
