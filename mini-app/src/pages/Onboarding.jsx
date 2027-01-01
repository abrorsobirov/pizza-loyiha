import { useEffect, useState } from "react";
import { welcomeImage } from "../welcome.js";

const slides = [
  {
    title: "Sizni ochlik",
    accent: "qiynayaptimi?",
    text: "Biz issiqqina pizzalarni tezkor yetkazamiz.",
    image: "peperoni",
  },
  {
    title: "Bu qanday",
    accent: "ishlaydi?",
    text: "Tanlang, buyurtma bering va rohatlaning.",
    image: "margarita",
  },
  {
    title: "Birinchi",
    accent: "mijozimiz bo'ling!",
    text: "Sevimli pizzangizni tanlang, qolganini bizga qo'yib bering.",
    image: "qazi",
  },
];

// Yangi mijozga 3 ta slayd, avval kirganlarga qisqa salom ko'rsatiladi
export default function Onboarding({ returning, brandName, onDone }) {
  const [index, setIndex] = useState(0);
  const [touchX, setTouchX] = useState(0);
  const slide = slides[index];
  const last = returning || index === slides.length - 1;

  useEffect(() => {
    if (!returning) return;
    const timer = setTimeout(onDone, 2500);
    return () => clearTimeout(timer);
  }, [returning, onDone]);

  const swipe = (event) => {
    if (returning) return;
    const distance = event.changedTouches[0].clientX - touchX;
    if (distance < -50 && !last) setIndex(index + 1);
    if (distance > 50 && index > 0) setIndex(index - 1);
  };

  return (
    <main className="welcome" onTouchStart={(e) => setTouchX(e.touches[0].clientX)} onTouchEnd={swipe}>
      {welcomeImage ? (
        <img className="welcome-photo" src={welcomeImage} alt="" />
      ) : (
        <img key={slide.image} className="welcome-pizza" src={`/pizza/${slide.image}.svg`} alt="" />
      )}
      <div className="glass">
        <div aria-live="polite">
          <h1>
            {returning ? "Xush kelibsiz" : slide.title}{" "}
            <em>{returning ? brandName : slide.accent}</em>
          </h1>
          {!returning && <p>{slide.text}</p>}
        </div>
        {!returning && (
          <div className="dots" aria-hidden="true">
            {slides.map((item, i) => <i key={item.image} className={i === index ? "now" : ""} />)}
          </div>
        )}
        <button className="primary" onClick={() => (last ? onDone() : setIndex(index + 1))}>
          {last ? "Boshla" : "Keyingi"}
        </button>
      </div>
    </main>
  );
}
