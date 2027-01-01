export const tg = window.Telegram?.WebApp;
export const inTelegram = Boolean(tg?.initData);
const supports = (version) => Boolean(tg?.isVersionAtLeast?.(version));

export function setupTelegram() {
  if (!inTelegram) return;
  tg.ready();
  tg.expand();
  if (supports("6.1")) {
    tg.setHeaderColor("#0f0c0b");
    tg.setBackgroundColor("#0f0c0b");
  }
  if (supports("7.10")) tg.setBottomBarColor?.("#0f0c0b");
  if (supports("7.7")) tg.disableVerticalSwipes();
}

export function tap() {
  if (inTelegram && supports("6.1")) tg.HapticFeedback.impactOccurred("light");
}

// Telegram'ning "orqaga" tugmasi
export function onBack(handler) {
  if (!inTelegram || !supports("6.1")) return () => {};
  tg.BackButton.onClick(handler);
  tg.BackButton.show();
  return () => {
    tg.BackButton.offClick(handler);
    tg.BackButton.hide();
  };
}

export async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(`/api/client${path}`, {
      method: options.body ? "POST" : "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Telegram-Init-Data": tg?.initData ?? "",
      },
      body: options.body && JSON.stringify(options.body),
    });
  } catch {
    throw new Error("Internet aloqasini tekshiring");
  }
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw Object.assign(new Error(data?.error ?? "Xatolik yuz berdi"), { code: data?.code });
  }
  return data;
}

// Nuqtali lokatsiya: avval Telegram orqali, bo'lmasa brauzer orqali
export function getPoint() {
  const fail = () => new Error("Lokatsiya olinmadi. Ruxsat bering yoki manzilni yozing");
  return new Promise((resolve, reject) => {
    const fromBrowser = () => {
      if (!navigator.geolocation) return reject(fail());
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => resolve({ lat: coords.latitude, lng: coords.longitude }),
        () => reject(fail()),
        { enableHighAccuracy: true, timeout: 15000 },
      );
    };
    if (!inTelegram || !supports("8.0")) return fromBrowser();

    const manager = tg.LocationManager;
    const ask = () => {
      if (!manager.isLocationAvailable) return fromBrowser();
      manager.getLocation((point) =>
        point ? resolve({ lat: point.latitude, lng: point.longitude }) : reject(fail()),
      );
    };
    if (manager.isInited) ask();
    else manager.init(ask);
  });
}

export const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Xotira yopiq bo'lsa, ilova baribir ishlayveradi
    }
  },
};

export const sum = (value) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")}\u00a0so'm`;

export const ingredients = (text) =>
  text
    .split(/[,\n]/)
    .map((part) => part.trim())
    .filter(Boolean);
