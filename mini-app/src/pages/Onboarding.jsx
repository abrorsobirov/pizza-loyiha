import { useState } from "react";

const slides = [
  {
    title: "Sizni ochlik qiynayaptimi?",
    text: "Biz issiqqina pizzalarni tezkor yetkazamiz.",
    images: ["peperoni"],
  },
  {
    title: "Bu qanday ishlaydi?",
    text: "Tanlang, buyurtma bering va rohatlaning.",
    images: ["margarita", "pishloqli"],
  },
  {
    title: "Birinchi mijozlarimizdan bo'ling!",
    text: "Sevimli pizzangizni tanlang, qolganini bizga qo'yib bering.",
    images: ["margarita", "qazi", "peperoni"],
  },
];

export default function Onboarding({ onDone }) {
  const [index, setIndex] = useState(0);
  const [touchX, setTouchX] = useState(null);
  const slide = slides[index];
  const last = index === slides.length - 1;

  const swipe = (event) => {
    const distance = event.changedTouches[0].clientX - touchX;
    if (distance < -50 && !last) setIndex(index + 1);
    if (distance > 50 && index > 0) setIndex(index - 1);
  };

  return (
    <main className="onboarding" onTouchStart={(e) => setTouchX(e.touches[0].clientX)} onTouchEnd={swipe}>
      <div key={index} className={`onboarding-art count-${slide.images.length}`}>
        {slide.images.map((name) => <img key={name} src={`/pizza/${name}.svg`} alt="" />)}
      </div>
      <div className="onboarding-text" aria-live="polite">
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
      </div>
      <div className="dots" aria-hidden="true">
        {slides.map((item, i) => <i key={item.title} className={i === index ? "now" : ""} />)}
      </div>
      <button className="primary" onClick={() => (last ? onDone() : setIndex(index + 1))}>
        {last ? "Boshla" : "Keyingi"}
      </button>
    </main>
  );
}
