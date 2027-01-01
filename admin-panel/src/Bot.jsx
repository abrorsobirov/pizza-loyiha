import { useEffect, useState } from "react";
import { api } from "./lib.js";

export default function Bot() {
  const [bot, setBot] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { api("/bot").then(setBot, (e) => setError(e.message)); }, []);

  const connect = async () => {
    setBusy(true);
    setError("");
    try {
      setBot(await api("/bot", "POST"));
    } catch (e) {
      setError(e.message);
    }
    setBusy(false);
  };

  return (
    <main className="narrow">
      <div className="title"><h1>Telegram bot</h1></div>
      {error && <p className="error" role="alert">{error}</p>}
      {!bot && !error && <p className="empty">Tekshirilmoqda…</p>}
      {bot && !bot.hasToken && (
        <p>Bot tokeni kiritilmagan. Vercel'da Settings → Environment Variables bo'limiga <code>BOT_TOKEN</code> qo'shing va Redeploy qiling.</p>
      )}
      {bot?.hasToken && (
        <>
          <p>
            <a href={`https://t.me/${bot.username}`} target="_blank" rel="noreferrer">@{bot.username}</a>{" "}
            {bot.connected ? "saytga ulangan." : "hali saytga ulanmagan."}
          </p>
          {bot.lastError && <p className="muted">Telegram'dagi oxirgi xato: {bot.lastError}</p>}
        </>
      )}
      {(bot?.hasToken || error) && (
        <button className="primary" disabled={busy} onClick={connect}>
          {busy ? "Ulanmoqda…" : bot?.connected ? "Qayta ulash" : "Botni ulash"}
        </button>
      )}
    </main>
  );
}
