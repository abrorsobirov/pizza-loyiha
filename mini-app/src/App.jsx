import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./components/Icon.jsx";
import ProductSheet from "./components/ProductSheet.jsx";
import { api, inTelegram, setupTelegram, store, tap, tg } from "./lib.js";
import Cart from "./pages/Cart.jsx";
import Catalog from "./pages/Catalog.jsx";
import Home from "./pages/Home.jsx";
import Onboarding from "./pages/Onboarding.jsx";
import Profile from "./pages/Profile.jsx";

const tabs = [
  ["home", "home", "Bosh sahifa"],
  ["catalog", "search", "Katalog"],
  ["cart", "cart", "Savatcha"],
  ["profile", "user", "Profil"],
];
const telegramName = tg?.initDataUnsafe?.user?.first_name ?? "";

export default function App() {
  const [onboarded, setOnboarded] = useState(() => store.get("onboarded", false));
  const [welcomed, setWelcomed] = useState(false);
  const [tab, setTab] = useState("home");
  const [menu, setMenu] = useState(null);
  const [menuError, setMenuError] = useState("");
  const [profile, setProfile] = useState({ name: telegramName, phone: "" });
  const [cart, setCart] = useState(() => store.get("cart", {}));
  const [cola, setCola] = useState(false);
  const [sheet, setSheet] = useState(null);
  const [toast, setToast] = useState("");
  const [ordered, setOrdered] = useState(false);
  const toastTimer = useRef();

  const loadMenu = useCallback(async () => {
    setMenuError("");
    try {
      const data = await api("/menu");
      const ids = new Set(data.products.map((p) => String(p.id)));
      setMenu(data);
      // Menyudan olib tashlangan pizzalar savatchadan ham chiqadi
      setCart((old) => Object.fromEntries(Object.entries(old).filter(([id]) => ids.has(id))));
    } catch (error) {
      setMenuError(error.message);
    }
  }, []);

  useEffect(() => {
    setupTelegram();
    loadMenu();
    if (inTelegram) api("/me").then(setProfile, () => {});
  }, [loadMenu]);

  useEffect(() => { store.set("cart", cart); }, [cart]);
  useEffect(() => { window.scrollTo(0, 0); }, [tab]);

  const enter = useCallback(() => {
    store.set("onboarded", true);
    setOnboarded(true);
    setWelcomed(true);
  }, []);

  const say = (message) => {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  const setQuantity = (id, quantity) => {
    tap();
    setCart(({ [id]: _, ...rest }) => (quantity > 0 ? { ...rest, [id]: quantity } : rest));
  };

  const add = (product) => {
    setSheet(null);
    const quantity = cart[product.id] ?? 0;
    if (quantity >= menu.maxQuantity) return say(`Ko'pi bilan ${menu.maxQuantity} ta olish mumkin`);
    setQuantity(product.id, quantity + 1);
    say(`${product.name} savatchaga qo'shildi`);
  };

  const repeat = (order) => {
    const available = new Set(menu.products.map((p) => p.id));
    const pizzas = order.items.filter((i) => i.productId);
    const found = pizzas.filter((i) => available.has(i.productId));
    if (found.length === 0) return say("Bu pizzalar hozir menyuda yo'q");
    setCart(Object.fromEntries(found.map((i) => [i.productId, i.quantity])));
    setCola(order.items.some((i) => !i.productId));
    setTab("cart");
    if (found.length < pizzas.length) say("Menyuda yo'q pizzalar qo'shilmadi");
  };

  const finish = (saved) => {
    setProfile(saved);
    setCart({});
    setCola(false);
    setOrdered(true);
    if (inTelegram) setTimeout(() => tg.close(), 1600);
  };

  if (!welcomed) {
    return <Onboarding returning={onboarded} brandName={menu?.brandName ?? ""} onDone={enter} />;
  }
  if (ordered) {
    return (
      <main className="center" role="status">
        <span className="big-check"><Icon name="check" size={40} /></span>
        <h1>Buyurtma qabul qilindi</h1>
        <p>Kuryerimiz tez orada bog'lanadi.</p>
      </main>
    );
  }
  if (!menu) {
    return (
      <main className="center">
        {menuError ? (
          <>
            <h1>Menyu ochilmadi</h1>
            <p>{menuError}</p>
            <button className="primary" onClick={loadMenu}>Qayta urinish</button>
          </>
        ) : (
          <img className="loading" src="/pizza/margarita.svg" alt="Yuklanmoqda" />
        )}
      </main>
    );
  }

  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <>
      {tab === "home" && (
        <Home menu={menu} userName={telegramName || "mehmon"} onOrder={() => setTab("catalog")} onOpenProduct={setSheet} onAdd={add} />
      )}
      {tab === "catalog" && <Catalog products={menu.products} onOpen={setSheet} onAdd={add} />}
      {tab === "cart" && (
        <Cart menu={menu} cart={cart} setQuantity={setQuantity} cola={cola} setCola={setCola}
          profile={profile} onCatalog={() => setTab("catalog")} onOrdered={finish} onMenuChanged={loadMenu} />
      )}
      {tab === "profile" && <Profile profile={profile} onRepeat={repeat} />}

      {sheet && <ProductSheet product={sheet} onClose={() => setSheet(null)} onAdd={add} />}
      <div className="toast" role="status" data-show={Boolean(toast)}>{toast}</div>

      <nav className="bottom">
        {tabs.map(([id, icon, label]) => (
          <button key={id} aria-current={tab === id ? "page" : undefined} onClick={() => { tap(); setTab(id); }}>
            <span className="nav-icon">
              <Icon name={icon} />
              {id === "cart" && count > 0 && <em>{count}</em>}
            </span>
            {label}
          </button>
        ))}
      </nav>
    </>
  );
}
