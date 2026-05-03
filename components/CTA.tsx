"use client";
export default function CTA() {
  return (
    <section
      id="iletisim"
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #404e5e 0%, #2a3847 100%)" }}
      aria-labelledby="cta-baslik"
    >
      {/* PLEAT LINES BACKGROUND */}
      <div className="absolute inset-0 pleat-bg-dark pointer-events-none" aria-hidden="true" />

      {/* SVG DECORATION */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 400 600" fill="none" className="h-full w-auto">
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x="0" y={i * 34} width="400" height="30" rx="2" fill="white" opacity={0.3 + (i % 3) * 0.1} />
          ))}
        </svg>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span
          className="inline-block text-xs font-bold tracking-widest uppercase mb-6 px-4 py-1.5 rounded-full"
          style={{ backgroundColor: "rgba(131,189,129,0.2)", color: "#83bd81" }}
        >
          Hemen Başlayın
        </span>

        <h2
          id="cta-baslik"
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Pencerenize Özel{" "}
          <span style={{ color: "#83bd81" }}>
            <a href="#urunler" style={{ color: "#83bd81", textDecoration: "none" }}>
              Plise Perde
            </a>
          </span>{" "}
          için Teklif Alın
        </h2>

        <p className="text-base sm:text-lg mb-4 leading-relaxed" style={{ color: "rgba(255,255,255,0.8)", maxWidth: "680px", margin: "0 auto 1.5rem" }}>
          <strong style={{ color: "white" }}>Fenetre Systems</strong> üretiminden doğrudan teklif almak için WhatsApp'a bir mesaj yeterlidir.{" "}
          Ölçü, kumaş tercihi ve teslimat bölgesi paylaşıldığında teklifiniz aynı gün hazırlanır.
        </p>
        <p className="text-sm mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", maxWidth: "580px", margin: "0 auto 2.5rem" }}>
          Türkiye geneli montaj dahil teslim • Almanya, Hollanda, Fransa, Belçika, Avusturya, İsviçre ve tüm Avrupa ülkeleri — 4–10 günde kapıya teslim
        </p>

        {/* MAIN CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20fenetre%20plise%20perde%20i%C3%A7in%20fiyat%20teklifi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp text-base py-4 px-8"
          >
            <WhatsAppIcon />
            WhatsApp'tan Teklif Al
          </a>
          <a
            href="tel:+905403363873"
            className="inline-flex items-center gap-2 justify-center font-semibold py-4 px-8 rounded-xl border-2 text-white transition-all duration-300 hover:bg-white hover:text-slate-800"
            style={{ borderColor: "rgba(255,255,255,0.4)", fontSize: "0.9375rem" }}
          >
            <PhoneIcon />
            +90 540 336 38 73
          </a>
        </div>

        {/* DEALER CTA */}
        <div
          className="rounded-2xl p-6 mb-10 inline-block"
          style={{ background: "rgba(131,189,129,0.12)", border: "1px solid rgba(131,189,129,0.3)", maxWidth: "500px" }}
        >
          <p className="text-sm font-semibold text-white mb-2">Bayi veya Toptan Sipariş mi Veriyorsunuz?</p>
          <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
            Türkiye ve Avrupa'da bayi ağımız genişlemektedir. Koşullar için WhatsApp üzerinden ulaşın.
          </p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20Fenetre%20plise%20perde%20bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-300"
            style={{ backgroundColor: "#83bd81", color: "white" }}
          >
            <WhatsAppIcon />
            Bayilik için WhatsApp
          </a>
        </div>

        {/* CONTACT INFO GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          {[
            { icon: <PhoneIcon />, label: "Telefon", val: "+90 540 336 38 73", href: "tel:+905403363873" },
            { icon: <WhatsAppIcon />, label: "WhatsApp", val: "+90 540 336 38 73", href: "https://wa.me/905403363873" },
            { icon: <MailIcon />, label: "E-Posta", val: "info@fenetresystems.com", href: "mailto:info@fenetresystems.com" },
            { icon: <MapIcon />, label: "Adres", val: "Cumhuriyet Mah. 2233 Sok. No:4/A Gebze / Kocaeli", href: "#" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-xl p-4 text-center transition-all duration-300 hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none" }}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <div className="flex justify-center mb-2" style={{ color: "#83bd81" }}>
                {item.icon}
              </div>
              <div className="text-xs font-semibold mb-1" style={{ color: "rgba(255,255,255,0.6)" }}>{item.label}</div>
              <div className="text-xs text-white leading-relaxed">{item.val}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.13v2.79z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function MapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
