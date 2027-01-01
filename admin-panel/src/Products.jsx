import { useEffect, useRef, useState } from "react";
import { api, sum } from "./lib.js";

const blank = { name: "", category: "", description: "", imageUrl: "", oldPrice: "", newPrice: "" };

function ProductForm({ product, categories, onClose, onSaved }) {
  const dialog = useRef(null);
  const [form, setForm] = useState(() =>
    product ? { ...product, oldPrice: product.oldPrice ?? "" } : blank,
  );
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { dialog.current.showModal(); }, []);

  const field = (key) => ({
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  });

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    const body = {
      ...form,
      newPrice: Number(form.newPrice),
      oldPrice: form.oldPrice === "" ? null : Number(form.oldPrice),
    };
    try {
      await (product ? api(`/products/${product.id}`, "PUT", body) : api("/products", "POST", body));
      onSaved();
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  return (
    <dialog ref={dialog} onClose={onClose} aria-label="Pizza ma'lumotlari">
      <form onSubmit={submit}>
        <h2>{product ? "Pizzani tahrirlash" : "Yangi pizza"}</h2>
        <label>Nomi<input required maxLength={80} {...field("name")} /></label>
        <label>
          Kategoriyasi
          <input required maxLength={40} list="categories" {...field("category")} />
          <datalist id="categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </label>
        <label>
          Tarkibi
          <textarea required rows={2} maxLength={500} placeholder="Motsarella, pomidor, rayhon" {...field("description")} />
          <small>Vergul bilan ajrating</small>
        </label>
        <div className="two">
          <label>Eski narxi<input type="number" min={1} step={1} {...field("oldPrice")} /><small>Chegirma bo'lmasa, bo'sh qoldiring</small></label>
          <label>Yangi narxi<input required type="number" min={1} step={1} {...field("newPrice")} /></label>
        </div>
        <label>
          Rasm manzili (URL)
          <input required maxLength={1000} placeholder="https://…" {...field("imageUrl")} />
        </label>
        {form.imageUrl && <img className="preview" src={form.imageUrl} alt="Rasm ko'rinishi" />}
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={onClose}>Bekor qilish</button>
          <button className="primary" disabled={busy}>{busy ? "Saqlanmoqda…" : "Saqlash"}</button>
        </div>
      </form>
    </dialog>
  );
}

export default function Products() {
  const [products, setProducts] = useState(null);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  const load = () =>
    api("/products").then((data) => { setProducts(data); setError(""); }, (e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const remove = async (product) => {
    if (!window.confirm(`"${product.name}" o'chirilsinmi? Uni qaytarib bo'lmaydi.`)) return;
    try {
      await api(`/products/${product.id}`, "DELETE");
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <main>
      <div className="title">
        <h1>Mahsulotlar</h1>
        <button className="primary" onClick={() => setEditing({})}>Pizza qo'shish</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {!products && !error && <p className="empty">Yuklanmoqda…</p>}
      {products?.length === 0 && <p className="empty">Menyu bo'sh. Birinchi pizzani qo'shing.</p>}
      {products?.length > 0 && (
        <table>
          <thead>
            <tr><th>Rasm</th><th>Nomi</th><th>Kategoriya</th><th>Tarkibi</th><th className="num">Eski narxi</th><th className="num">Yangi narxi</th><th></th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td data-label="Rasm"><img src={p.imageUrl} alt="" /></td>
                <td data-label="Nomi"><b>{p.name}</b></td>
                <td data-label="Kategoriya">{p.category}</td>
                <td data-label="Tarkibi" className="address">{p.description}</td>
                <td data-label="Eski narxi" className="num">{p.oldPrice ? <s>{sum(p.oldPrice)}</s> : "—"}</td>
                <td data-label="Yangi narxi" className="num"><b>{sum(p.newPrice)}</b></td>
                <td className="nowrap row-actions">
                  <button className="link" onClick={() => setEditing(p)}>Tahrirlash</button>
                  <button className="link danger" onClick={() => remove(p)}>O'chirish</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editing && (
        <ProductForm product={editing.id ? editing : null}
          categories={[...new Set(products?.map((p) => p.category))]}
          onClose={() => setEditing(null)}
          onSaved={() => { setEditing(null); load(); }} />
      )}
    </main>
  );
}
