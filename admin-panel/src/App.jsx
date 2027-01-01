import { useEffect, useState } from "react";
import Bot from "./Bot.jsx";
import { hasToken, setToken } from "./lib.js";
import Login from "./Login.jsx";
import Orders from "./Orders.jsx";
import Products from "./Products.jsx";

const pages = { Buyurtmalar: Orders, Mahsulotlar: Products, Bot };

export default function App() {
  const [loggedIn, setLoggedIn] = useState(hasToken);
  const [page, setPage] = useState("Buyurtmalar");

  useEffect(() => {
    const logout = () => setLoggedIn(false);
    window.addEventListener("logout", logout);
    return () => window.removeEventListener("logout", logout);
  }, []);

  if (!loggedIn) return <Login onDone={() => setLoggedIn(true)} />;

  const Page = pages[page];
  return (
    <>
      <header>
        <nav>
          {Object.keys(pages).map((name) => (
            <button key={name} aria-current={page === name ? "page" : undefined} onClick={() => setPage(name)}>{name}</button>
          ))}
        </nav>
        <button className="link" onClick={() => { setToken(""); setLoggedIn(false); }}>Chiqish</button>
      </header>
      <Page />
    </>
  );
}
