"use client";
export default function Footer() {
  const productLinks = [
    { label: "Plise Perde", href: "#urunler" },
    { label: "Gece Gündüz Plise Perde", href: "#urunler" },
    { label: "Blackout Plise Perde", href: "#urunler" },
    { label: "Honeycomb Plise Perde", href: "#urunler" },
    { label: "Saten Plise Perde", href: "#urunler" },
    { label: "Tül Plise Perde", href: "#urunler" },
    { label: "Keten Plise Perde", href: "#urunler" },
    { label: "Pliseli Perde", href: "#urunler" },
    { label: "Yarı Karartma Plise Perde", href: "#urunler" },
    { label: "Baskılı Plise Perde", href: "#urunler" },
  ];

  const socialLinks = [
    { label: "Facebook", href: "https://www.facebook.com/FenetreSystems/", icon: <FbIcon /> },
    { label: "Instagram", href: "https://www.instagram.com/fenetresystems/", icon: <IgIcon /> },
    { label: "Twitter / X", href: "https://x.com/FenetreSystems", icon: <XIcon /> },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/fenetresystems/", icon: <LiIcon /> },
    { label: "Pinterest", href: "https://tr.pinterest.com/fenetresystems/", icon: <PinIcon /> },
    { label: "YouTube", href: "https://www.youtube.com/@FenetreSystems", icon: <YtIcon /> },
  ];

  return (
    <footer style={{ backgroundColor: "#1a2433" }} aria-label="Site Footer">
      {/* TOP WAVE */}
      <div className="pleat-divider" aria-hidden="true">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10">
          <path d="M0 40V20C360 0 720 0 1080 20C1260 30 1380 35 1440 38V40H0Z" fill="#1a2433" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* BRAND COLUMN */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="32" height="32" rx="8" fill="#404e5e" />
                {[6, 10, 14, 18, 22, 26, 30].map((x, i) => (
                  <line key={i} x1={x} y1="7" x2={x - 2} y2="29" stroke="#83bd81" strokeWidth={i % 2 === 0 ? "1.5" : "0.75"} strokeLinecap="round" opacity={i % 2 === 0 ? 1 : 0.5} />
                ))}
                <rect x="4" y="6" width="28" height="2" rx="1" fill="#83bd81" opacity="0.6" />
                <rect x="4" y="28" width="28" height="2" rx="1" fill="#83bd81" opacity="0.6" />
              </svg>
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-lg" style={{ color: "white", fontFamily: "'Playfair Display', serif" }}>Fenetre</span>
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#83bd81" }}>Plise Perde</span>
              </div>
            </div>
            <p className="text-sm mb-6 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
              Gebze merkezli <strong style={{ color: "rgba(255,255,255,0.8)" }}>Fenetre Systems</strong> üretiminden{" "}
              <a href="#urunler" style={{ color: "#83bd81", textDecoration: "underline", textDecorationColor: "#83bd81" }}>plise perde</a>{" "}
              ve diğer iç pencere sistemleri; Türkiye genelinde montaj dahil, Avrupa'ya 4–10 günde kapı teslim.
            </p>
            {/* SOCIAL */}
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors duration-200"
                  style={{ backgroundColor: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.6)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(131,189,129,0.2)"; (e.currentTarget as HTMLAnchorElement).style.color = "#83bd81"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)"; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase" style={{ color: "#83bd81" }}>
              Ürünler
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors duration-200 hover:text-white flex items-center gap-2"
                    style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                  >
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "#83bd81" }} />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase" style={{ color: "#83bd81" }}>
              Hızlı Erişim
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Neden Fenetre?", href: "#marka-degeri" },
                { label: "Nasıl Çalışır?", href: "#surec" },
                { label: "Hizmet Bölgeleri", href: "#hizmet-bolgesi" },
                { label: "Sıkça Sorulan Sorular", href: "#sss" },
                { label: "İletişim", href: "#iletisim" },
                { label: "Bayilik İçin WhatsApp", href: "https://wa.me/905403363873?text=Bayilik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum." },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors duration-200 hover:text-white flex items-center gap-2"
                    style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                    target={l.href.startsWith("https") ? "_blank" : undefined}
                    rel={l.href.startsWith("https") ? "noopener noreferrer" : undefined}
                  >
                    <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: "#83bd81" }} />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-bold mb-5 tracking-widest uppercase" style={{ color: "#83bd81" }}>
              İletişim
            </h3>
            <ul className="space-y-4">
              <li>
                <a href="tel:+905403363873" className="flex items-start gap-3 group" style={{ textDecoration: "none" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: "rgba(131,189,129,0.15)" }}>
                    <PhoneIcon />
                  </div>
                  <div>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>Telefon / WhatsApp</div>
                    <div className="text-sm text-white group-hover:opacity-80 transition-opacity">+90 540 336 38 73</div>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@fenetresystems.com" className="flex items-start gap-3 group" style={{ textDecoration: "none" }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: "rgba(131,189,129,0.15)" }}>
                    <MailIcon />
                  </div>
                  <div>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>E-Posta</div>
                    <div className="text-sm text-white group-hover:opacity-80 transition-opacity">info@fenetresystems.com</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: "rgba(131,189,129,0.15)" }}>
                    <MapIcon />
                  </div>
                  <div>
                    <div className="text-xs font-semibold mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>Adres</div>
                    <div className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.7)" }}>
                      Cumhuriyet Mah. 2233 Sok. No:4/A<br />
                      Gebze / Kocaeli, Türkiye
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © {new Date().getFullYear()} Fenetre Plise Perde — Tüm hakları saklıdır.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            Kaynak:{" "}
            <a
              href="https://www.fenetresystems.com"
              target="_blank"
              rel="noopener noreferrer dofollow"
              className="transition-colors duration-200 hover:opacity-80"
              style={{ color: "#83bd81", textDecoration: "underline", textDecorationColor: "#83bd81" }}
            >
              Fenetre Systems
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.13v2.79z" /></svg>;
}
function MailIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
}
function MapIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>;
}
function FbIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>;
}
function IgIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
}
function XIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
}
function LiIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>;
}
function PinIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C8.1 0 5 3.1 5 7c0 5.2 7 17 7 17s7-11.8 7-17c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5S10.6 4.5 12 4.5s2.5 1.1 2.5 2.5S13.4 9.5 12 9.5z" /></svg>;
}
function YtIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" /></svg>;
}
