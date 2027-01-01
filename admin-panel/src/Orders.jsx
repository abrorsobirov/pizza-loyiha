import { useEffect, useState } from "react";
import { api, sum } from "./lib.js";

const filters = [
  ["", "Barchasi"],
  ["kutilmoqda", "Kutilmoqda"],
  ["yetkazildi", "Yetkazildi"],
];
const date = (value) =>
  new Date(value).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    const load = () => {
      if (document.hidden) return;
      api("/orders").then(
        (data) => { if (alive) { setOrders(data); setError(""); } },
        (e) => alive && setError(e.message),
      );
    };
    load();
    const timer = setInterval(load, 10_000);
    document.addEventListener("visibilitychange", load);
    return () => {
      alive = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, []);

  const setStatus = async (id, status) => {
    try {
      await api(`/orders/${id}`, "PATCH", { status });
      setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };

  const visible = orders?.filter((o) => !filter || o.status === filter);

  return (
    <main>
      <div className="title">
        <h1>Buyurtmalar</h1>
        <div className="tags">
          {filters.map(([value, label]) => (
            <button key={label} aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {label} <span>{orders?.filter((o) => !value || o.status === value).length ?? ""}</span>
            </button>
          ))}
        </div>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {!orders && !error && <p className="empty">Yuklanmoqda…</p>}
      {visible?.length === 0 && (
        <p className="empty">Buyurtma yo'q. Yangisi tushsa, shu yerda o'zi paydo bo'ladi.</p>
      )}
      {visible?.length > 0 && (
        <table>
          <thead>
            <tr><th>№</th><th>Mijoz</th><th>Buyurtma</th><th>Manzil</th><th className="num">Jami</th><th>Sana</th><th>Holati</th></tr>
          </thead>
          <tbody>
            {visible.map(({ id, user, items, location, total, createdAt, status }) => (
              <tr key={id}>
                <td data-label="№">{id}</td>
                <td data-label="Mijoz">
                  <div><b>{user.name}</b><br /><a href={`tel:${user.phone}`}>{user.phone}</a></div>
                </td>
                <td data-label="Buyurtma">
                  <ul>{items.map((i, n) => <li key={n}>{i.name} × {i.quantity}</li>)}</ul>
                </td>
                <td data-label="Manzil" className="address">
                  <div>
                    {location.address}
                    {location.lat != null && (
                      <a href={`https://www.google.com/maps?q=${location.lat},${location.lng}`} target="_blank" rel="noreferrer">
                        Xaritada ochish
                      </a>
                    )}
                  </div>
                </td>
                <td data-label="Jami" className="num"><b>{sum(total)}</b></td>
                <td data-label="Sana" className="nowrap">{date(createdAt)}</td>
                <td data-label="Holati">
                  <select className={status} aria-label={`${id}-buyurtma holati`} value={status}
                    onChange={(e) => setStatus(id, e.target.value)}>
                    <option value="kutilmoqda">Kutilmoqda</option>
                    <option value="yetkazildi">Yetkazildi</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
