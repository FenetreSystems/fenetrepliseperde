"use client";
import { useEffect, useRef } from "react";
import { ChevronDown, Star, Shield, Truck } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const parallaxEl = hero.querySelector<HTMLElement>(".hero-parallax");
      if (parallaxEl) {
        parallaxEl.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(145deg, #f8fdf8 0%, #eef7ee 45%, #f0f4f8 100%)" }}
      aria-label="Fenetre Plise Perde Ana Sayfa"
    >
      {/* PLEAT PATTERN BACKGROUND */}
      <div className="absolute inset-0 pleat-bg pointer-events-none" aria-hidden="true" />

      {/* ANIMATED PLEAT ILLUSTRATION — RIGHT SIDE */}
      <div className="hero-parallax absolute right-0 top-0 bottom-0 w-1/2 lg:w-2/5 pointer-events-none hidden md:block" aria-hidden="true">
        <PleatWindowIllustration />
      </div>

      {/* FLOATING BADGES */}
      <div className="absolute top-28 right-8 lg:right-16 hidden lg:block animate-float" aria-hidden="true">
        <div className="trust-badge shadow-lg">
          <Star size={14} fill="#83bd81" style={{ color: "#83bd81" }} />
          <span>Avrupa Standardı Üretim</span>
        </div>
      </div>
      <div
        className="absolute top-52 right-4 lg:right-8 hidden lg:block animate-float"
        style={{ animationDelay: "1.5s" }}
        aria-hidden="true"
      >
        <div className="trust-badge shadow-lg">
          <Truck size={14} style={{ color: "#83bd81" }} />
          <span>4–10 Günde Teslim</span>
        </div>
      </div>
      <div
        className="absolute bottom-44 right-16 lg:right-24 hidden lg:block animate-float"
        style={{ animationDelay: "3s" }}
        aria-hidden="true"
      >
        <div className="trust-badge shadow-lg">
          <Shield size={14} style={{ color: "#83bd81" }} />
          <span>Garantili Ürün</span>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-2xl xl:max-w-3xl">
          {/* LABEL */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase" style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050", border: "1px solid rgba(131,189,129,0.3)" }}>
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "#83bd81" }}
            />
            Türkiye Üretimi · Avrupa Teslimatlı
          </div>

          {/* HEADING */}
          <h1
            className="mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            <span className="block text-5xl sm:text-6xl xl:text-7xl font-bold">
              Fenetre
            </span>
            <span
              className="block text-5xl sm:text-6xl xl:text-7xl font-bold italic"
              style={{ color: "#83bd81" }}
            >
              Plise Perde
            </span>
            <span className="block text-2xl sm:text-3xl xl:text-4xl font-normal mt-2" style={{ color: "#6a7f95", fontFamily: "'Inter', sans-serif", fontStyle: "normal" }}>
              Pencereleriniz için Doğru Tercih
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="text-base sm:text-lg mb-3 leading-relaxed"
            style={{ color: "#4a5568", maxWidth: "560px" }}
          >
            <strong style={{ color: "#404e5e" }}>Fenetre Systems</strong> çatısı altında,{" "}
            <a href="#urunler" style={{ color: "#83bd81", textDecoration: "underline", textDecorationColor: "#83bd81", textUnderlineOffset: "3px", fontWeight: 600 }}>plise perdeden</a>{" "}
            honeycomb sistemlere uzanan geniş bir ürün ailesiyle; Gebze'deki üretim tesisimizde her pencere ölçüsüne özel üretim yapıyor, Türkiye genelinde montaj dahil teslim ediyoruz.
          </p>
          <p
            className="text-base sm:text-lg mb-8 leading-relaxed"
            style={{ color: "#4a5568", maxWidth: "560px" }}
          >
            Almanya'dan Hollanda'ya, Fransa'dan Avusturya'ya —{" "}
            <strong style={{ color: "#404e5e" }}>Avrupa'nın tüm ülkelerine</strong>{" "}
            4 ila 10 iş günü içinde kapı teslim hizmetimiz aktif olarak devam etmektedir. Ürünler Avrupa standartlarında paketlenerek demonte biçimde gönderilir.
          </p>

          {/* CTA BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20fenetre%20plise%20perde%20fiyat%20teklifi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon />
              WhatsApp'tan Teklif Al
            </a>
            <a href="#urunler" className="btn-secondary">
              Ürünleri İncele
              <ChevronDown size={18} />
            </a>
          </div>

          {/* STAT ROW */}
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            {[
              { val: "10+", label: "Yıllık Sektör Deneyimi" },
              { val: "32", label: "Avrupa Ülkesine Teslimat" },
              { val: "50K+", label: "Montajlı Ürün" },
              { val: "%100", label: "Ölçüye Özel Üretim" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold" style={{ color: "#83bd81" }}>
                  {stat.val}
                </span>
                <span className="text-xs text-gray-500 font-medium mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "#404e5e" }}>
          Keşfet
        </span>
        <div
          className="w-5 h-8 rounded-full border-2 flex items-start justify-center pt-1"
          style={{ borderColor: "#404e5e" }}
          aria-hidden="true"
        >
          <div
            className="w-1 h-2 rounded-full animate-bounce"
            style={{ backgroundColor: "#83bd81" }}
          />
        </div>
      </div>

      {/* WAVE DIVIDER */}
      <div className="absolute bottom-0 left-0 right-0 pleat-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12 md:h-16">
          <path
            d="M0 60V30C180 5 360 0 540 15C720 30 900 50 1080 45C1260 40 1380 20 1440 10V60H0Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}

function PleatWindowIllustration() {
  const slats = Array.from({ length: 22 }, (_, i) => i);
  return (
    <div className="absolute inset-0 flex items-center justify-end pr-0">
      <svg
        viewBox="0 0 520 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto opacity-90"
        aria-hidden="true"
      >
        {/* WINDOW FRAME */}
        <rect x="80" y="40" width="360" height="600" rx="12" fill="#f0f4f8" stroke="#d1dce8" strokeWidth="2" />
        <rect x="95" y="55" width="330" height="570" rx="8" fill="#e8f4ff" opacity="0.5" />

        {/* PLEAT SLATS */}
        {slats.map((i) => {
          const y = 60 + i * (555 / slats.length);
          const offset = i % 2 === 0 ? 0 : 6;
          const alpha = 0.55 + (i % 3) * 0.1;
          return (
            <g key={i}>
              <rect
                x={95 + offset}
                y={y}
                width={330 - offset * 2}
                height={555 / slats.length - 1}
                rx="1"
                fill={i % 2 === 0 ? "#83bd81" : "#9ccb9a"}
                opacity={alpha}
              />
              {i % 2 === 0 && (
                <line
                  x1={95 + offset}
                  y1={y + (555 / slats.length) / 2}
                  x2={425 - offset}
                  y2={y + (555 / slats.length) / 2}
                  stroke="rgba(64,78,94,0.07)"
                  strokeWidth="0.5"
                />
              )}
            </g>
          );
        })}

        {/* TOP RAIL */}
        <rect x="88" y="50" width="344" height="18" rx="6" fill="#404e5e" />
        {/* BOTTOM RAIL */}
        <rect x="88" y="612" width="344" height="18" rx="6" fill="#404e5e" />

        {/* CORD */}
        <line x1="260" y1="68" x2="260" y2="612" stroke="rgba(64,78,94,0.3)" strokeWidth="1.5" strokeDasharray="4 3" />

        {/* LIGHT RAYS */}
        {[110, 160, 210, 260, 310, 360, 410].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1="68"
            x2={x - 20}
            y2="630"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="4"
          />
        ))}

        {/* WINDOW CROSSBARS */}
        <line x1="260" y1="55" x2="260" y2="625" stroke="#d1dce8" strokeWidth="2" />
        <line x1="95" y1="340" x2="425" y2="340" stroke="#d1dce8" strokeWidth="2" />

        {/* FRAME SHADOW */}
        <rect x="80" y="40" width="360" height="600" rx="12" fill="none" stroke="#404e5e" strokeWidth="3" opacity="0.15" />
      </svg>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
