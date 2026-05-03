"use client";
import { useState } from "react";

const mainProducts = [
  {
    id: "plise-perde",
    name: "Plise Perde",
    slug: "plise-perde",
    tag: "En Çok Tercih",
    icon: PliseIcon,
    shortDesc: "Kompakt yapısı ve akordeon katlama mekanizmasıyla her pencereye kusursuz uyum sağlar.",
    detail:
      "Standart plise perde, yatay kıvrımlardan oluşan ve herhangi bir pencere tipine monte edilebilen çok yönlü bir sistemdir. Pencere camına doğrudan vidasız uygulanabildiği gibi kasaya da monte edilir. Farklı kumaş geçirgenliği seçenekleri sayesinde ışık kontrolü tam olarak ayarlanır.",
    features: ["Montaj dahil teslim", "Ölçüye özel üretim", "100+ renk seçeneği", "Cam balkon uyumlu"],
    color: "#83bd81",
  },
  {
    id: "gece-gunduz",
    name: "Gece Gündüz Plise Perde",
    slug: "gece-gunduz-plise-perde",
    tag: "Çift Fonksiyon",
    icon: GecegunduzIcon,
    shortDesc: "Tek bir mekanizma içinde hem yarı şeffaf hem karartma fonksiyonu sunan çift katlı sistem.",
    detail:
      "Çift kumaş katmanından oluşan bu model, gündüz gün ışığını yumuşatırken geceleri tam mahremiyet sağlar. Üst ve alt hareketi bağımsız olarak kontrol edilebilir. Yatak odaları ile oturma alanları için idealtir.",
    features: ["Bağımsız kontrol", "Maksimum mahremiyet", "Enerji tasarrufu", "Sesli kullanım yok"],
    color: "#404e5e",
  },
  {
    id: "yari-karartma",
    name: "Yarı Karartma Plise Perde",
    slug: "yari-karartma-plise-perde",
    tag: "Dengeli Işık",
    icon: YarikararIcon,
    shortDesc: "Gün ışığını filtreler; mekânı karanlığa boğmadan göz yorgunluğunu önler.",
    detail:
      "Işık geçirgenliği yüzde on ila kırk arasında olan bu kumaşlar, ofisler ve çalışma odaları için geliştirilmiştir. UV ışınlarına karşı ekstra kaplama uygulanmıştır; mobilyaların ve zemin kaplamalarının solmasını engeller.",
    features: ["UV koruma kaplama", "Ofis & çalışma odası", "Yoğun renk seçeneği", "Toz tutmayan yüzey"],
    color: "#6aab68",
  },
  {
    id: "blackout",
    name: "Blackout Plise Perde",
    slug: "blackout-plise-perde",
    tag: "Tam Karartma",
    icon: BlackoutIcon,
    shortDesc: "Üçlü kaplama teknolojisiyle ışığı yüzde doksandokuz oranında engeller.",
    detail:
      "Özel alüminyum yansıtma katmanı içeren blackout kumaş, hem ışığı hem de ısıyı bloke eder. Uyku kalitesini doğrudan artıran bu model, bebek odaları ile vardiyalı çalışanların tercihidir. Gürültü emme özelliği ek konfor sunar.",
    features: ["%99 ışık engelleme", "Alüminyum ısı bariyeri", "Gürültü azaltma", "Bebek odası uyumlu"],
    color: "#2a3847",
  },
  {
    id: "honeycomb",
    name: "Honeycomb Plise Perde",
    slug: "honeycomb-plise-perde",
    tag: "Enerji Tasarrufu",
    icon: HoneycombIcon,
    shortDesc: "Petek hücre yapısıyla ısı yalıtımında rakipsiz; enerji faturalarını ciddi ölçüde düşürür.",
    detail:
      "Çift veya tekli hücre tasarımıyla üretilen honeycomb perde, cam yüzey ile oda arasında durağan hava katmanı oluşturur. Isı transferi yüzde kırka kadar azalır. Avrupa'da enerji verimliliği sertifikasına katkı sağlar.",
    features: ["%40 ısı transferi azalması", "Tekli & çift hücre", "Sertifikalı yalıtım", "Hava geçirmez kenar"],
    color: "#f59e0b",
  },
  {
    id: "saten",
    name: "Saten Plise Perde",
    slug: "saten-plise-perde",
    tag: "Premium Doku",
    icon: SatenIcon,
    shortDesc: "İpeksi yüzey dokusuyla mekâna lüks ve sofistike bir atmosfer katar.",
    detail:
      "Parlak saten finish kumaş, ışığı zarif biçimde yansıtarak mekânda derinlik hissi yaratır. Renk seçenekleri geniştir; salon ve misafir odaları için idealdir. Yüzeyi kolayca temizlenen yapısıyla bakımı zahmetsizdir.",
    features: ["Işık yansıtma etkisi", "Geniş renk paleti", "Kolay temizlik", "Prestij görünüm"],
    color: "#8b7cf8",
  },
  {
    id: "tul",
    name: "Tül Plise Perde",
    slug: "tul-plise-perde",
    tag: "Şeffaf & Hafif",
    icon: TulIcon,
    shortDesc: "Şeffaf yapısıyla gün ışığını filtreler; dış görünüşü korurken mahremiyet sağlar.",
    detail:
      "Yüzde seksen ila doksan ışık geçirgenliğine sahip olan tül plise model, manzarayı engellemeden doğal aydınlığı içeri davet eder. Kış bahçeleri ve cam balkonlar için birincil tercih olmuştur.",
    features: ["Manzara koruyan görünüm", "Yüksek ışık geçirgenliği", "Cam balkon uyumu", "Ultra hafif yapı"],
    color: "#06b6d4",
  },
  {
    id: "keten",
    name: "Keten Plise Perde",
    slug: "keten-plise-perde",
    tag: "Doğal Doku",
    icon: KetenIcon,
    shortDesc: "Organik keten ipliğiyle dokunmuş kumaş; doğal ve sıcak bir ambiyans oluşturur.",
    detail:
      "Biyobozunur hammadde kullanımıyla üretilen keten kumaş, doğa dostu bir seçenektir. Kumaşın kendine özgü dokusu, Skandinav ve minimalist iç mekânlara mükemmel uyum sağlar. Anti-statik özelliği toz birikimini önler.",
    features: ["Doğa dostu üretim", "Anti-statik", "Skandinav tarzı", "Hijyen kolaylığı"],
    color: "#d97706",
  },
  {
    id: "baskili",
    name: "Baskılı Plise Perde",
    slug: "baskili-plise-perde",
    tag: "Kişisel Tasarım",
    icon: BaskiliIcon,
    shortDesc: "İstenilen desen ve motif, yüksek çözünürlüklü dijital baskıyla kumaşa aktarılır.",
    detail:
      "Çiçek, geometri, soyut veya özel sipariş görseller için üretilen bu model, mekânı özgünleştirir. Solmayan mürekkep teknolojisi kullanılır. Çocuk odaları ve ticari alanlar için kişiselleştirilmiş çözümler sunar.",
    features: ["Dijital baskı teknolojisi", "Özel sipariş motif", "Solmaz mürekkep", "Çocuk odası uyumu"],
    color: "#ec4899",
  },
  {
    id: "desenli",
    name: "Desenli Plise Perde",
    slug: "desenli-plise-perde",
    tag: "Dekoratif",
    icon: DesenliIcon,
    shortDesc: "Dokuya işlenmiş geometrik ve floral desenlerle mekânın karakterini güçlendirir.",
    detail:
      "Jakarlı dokuma tekniğiyle üretilen desenli kumaşlar, baskı değil doku farkıyla tasarım yaratır. Solmaya ve buruşmaya dayanıklıdır. Zaman içinde şeklini koruyan yapısıyla uzun yıllar aynı kalitede hizmet sunar.",
    features: ["Jakarlı dokuma", "Solmaz renk dayanımı", "Buruşmaz yapı", "Lüks iç mekân uyumu"],
    color: "#10b981",
  },
];

const otherProducts = [
  { name: "Sineklik", desc: "Alüminyum kasalı, örgülü tel sistemi. Böcek geçirmez." },
  { name: "Plise Sineklik", desc: "Kapı ve balkon açıklıklarına uygun katlanabilir sineklik." },
  { name: "Jaluzi Perde", desc: "Yatay lamelli alüminyum sistem; ışık açısını hassas kontrol eder." },
  { name: "Düet Perde", desc: "Zebra görünümde iki farklı kumaş katmanı; modern çizgi." },
  { name: "Zip Perde", desc: "Rüzgar ve dış etken sızdırmazlığı için yüksek gerilimli PVC sistem." },
];

export default function Products() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="urunler" className="section-pad bg-white" aria-labelledby="urunler-baslik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
          >
            Ürün Ailemiz
          </span>
          <h2
            id="urunler-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            <a href="#urunler" style={{ color: "inherit", textDecoration: "none" }}>
              Plise Perde
            </a>{" "}
            Modelleri
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Her pencere farklı bir ihtiyaç taşır. <strong style={{ color: "#404e5e" }}>Fenetre Systems</strong>, on farklı{" "}
            <a href="#urunler" style={{ color: "#83bd81", fontWeight: 600, textDecoration: "underline", textDecorationColor: "#83bd81", textUnderlineOffset: "3px" }}>
              pliseli perde
            </a>{" "}
            modeliyle konuttan ticarete, cam balkondan eğimli çatı penceresine kadar her noktaya çözüm üretir.
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
          {mainProducts.map((p) => {
            const IconComp = p.icon;
            const isActive = active === p.id;
            return (
              <div
                key={p.id}
                className="product-card rounded-2xl border overflow-hidden cursor-pointer"
                style={{
                  borderColor: isActive ? p.color : "rgba(131,189,129,0.18)",
                  background: isActive ? `linear-gradient(145deg, ${p.color}08, ${p.color}14)` : "white",
                  boxShadow: isActive ? `0 12px 40px ${p.color}22` : "0 2px 12px rgba(0,0,0,0.05)",
                }}
                onClick={() => setActive(isActive ? null : p.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setActive(isActive ? null : p.id)}
                aria-expanded={isActive}
                aria-label={`${p.name} detayları`}
              >
                <div className="p-5">
                  {/* TAG */}
                  <span
                    className="inline-block text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-3"
                    style={{ backgroundColor: `${p.color}18`, color: p.color }}
                  >
                    {p.tag}
                  </span>

                  {/* ICON */}
                  <div className="mb-4 w-14 h-14 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${p.color}14` }}>
                    <IconComp color={p.color} />
                  </div>

                  {/* CONTENT */}
                  <h3 className="text-base font-bold mb-2" style={{ color: "#404e5e" }}>
                    {p.name}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">{p.shortDesc}</p>

                  {/* EXPAND INDICATOR */}
                  <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: p.color }}>
                    {isActive ? "Kapat" : "Detaylar"}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ transform: isActive ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* EXPANDED DETAIL */}
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: isActive ? "400px" : "0" }}
                >
                  <div className="px-5 pb-5 border-t" style={{ borderColor: `${p.color}20` }}>
                    <p className="text-sm text-gray-600 leading-relaxed mt-4 mb-4">{p.detail}</p>
                    <ul className="space-y-1.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm font-medium" style={{ color: "#404e5e" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={p.color} strokeWidth="2.5" strokeLinecap="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`https://wa.me/905403363873?text=Merhaba%2C%20${encodeURIComponent(p.name)}%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 btn-whatsapp text-xs py-2.5 px-4 w-full justify-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <WhatsAppMini />
                      Bu Ürün İçin Teklif Al
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* RICH CONTENT BLOCK */}
        <div className="rich-content mb-16 max-w-4xl mx-auto">
          <h2>
            <a href="#urunler" style={{ color: "#404e5e", textDecoration: "none" }}>
              Fenetre Plise Perde
            </a>{" "}
            Neden Farklı?
          </h2>
          <p>
            Piyasada onlarca perde markası var. Ama <strong>Fenetre Systems</strong>, yalnızca satmaz; tasarım aşamasından sevkiyata kadar zincirin her halkasını kendi kontrolünde tutar.{" "}
            <em>Gebze'deki üretim tesisimiz</em>, Avrupa standartlarını karşılayan özel ekipmanlarla donatılmıştır.
            Her <a href="#urunler" style={{ color: "#83bd81", fontWeight: 600 }}>plise perde modeli</a>, siparişten sonra o pencereye özgü ölçülerde kesilip dikilir.
          </p>
          <p>
            Fabrikadan çıkan her ürün, <strong>EN 13120</strong> İç Perde Standardı gerekliliklerine uygunluk için nihai kalite kontrol sürecinden geçer.{" "}
            <u>Kord mekanizmaları çocuk güvenliği testinden geçirilir</u>.{" "}
            Profil alüminyumlar anodize işleme tabi tutularak korozyon direnci artırılır.
          </p>

          <h3>Hangi Pencereye Hangi Plise Perde?</h3>
          <table>
            <thead>
              <tr>
                <th>Pencere / Alan Tipi</th>
                <th>Önerilen Model</th>
                <th>Temel Avantaj</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Yatak odası</td><td>Blackout / Gece Gündüz</td><td>Tam karartma, uyku kalitesi</td></tr>
              <tr><td>Oturma odası</td><td>Tül / Yarı Karartma</td><td>Gün ışığı filtresi, manzara</td></tr>
              <tr><td>Çalışma odası / ofis</td><td>Yarı Karartma</td><td>Ekran yansıması önleme</td></tr>
              <tr><td>Cam balkon</td><td>Plise / Zip Perde</td><td>Rüzgar sızdırmazlığı</td></tr>
              <tr><td>Çatı / eğimli pencere</td><td>Honeycomb Plise</td><td>Isı yalıtımı, özel ray</td></tr>
              <tr><td>Kış bahçesi</td><td>Tül / Keten Plise</td><td>Doğal ışık, dekoratif</td></tr>
              <tr><td>Bebek odası</td><td>Blackout Plise</td><td>Sessizlik, karanlık ortam</td></tr>
            </tbody>
          </table>

          <h3>Ölçü Nasıl Alınır?</h3>
          <ol>
            <li>Pencerenin genişliğini en az üç farklı noktadan ölçün; en küçük değeri not edin.</li>
            <li>Yüksekliği, ray üstünden sill altına kadar milimetre hassasiyetiyle belirleyin.</li>
            <li>Cam üstü montaj için pencere kasasının dışı, çerçeve içi montaj için içi ölçülür.</li>
            <li>WhatsApp üzerinden fotoğraf ve ölçüleri iletin; ekibimiz doğrulamasını yapar.</li>
            <li>Onay sonrası üretim başlar; Türkiye için 5–7, Avrupa için 8–14 iş günü teslim edilir.</li>
          </ol>
        </div>

        {/* DİĞER ÜRÜNLER */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: "#404e5e", fontFamily: "'Playfair Display', serif" }}>
            Diğer Ürünlerimiz
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {otherProducts.map((op) => (
              <div
                key={op.name}
                className="rounded-xl p-5 border text-center"
                style={{ borderColor: "rgba(131,189,129,0.2)", background: "#f8fdf8" }}
              >
                <div className="w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: "rgba(131,189,129,0.15)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#83bd81" strokeWidth="2" strokeLinecap="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    {[7,10,13,16].map(y => <line key={y} x1="3" y1={y} x2="21" y2={y} strokeOpacity="0.5" />)}
                  </svg>
                </div>
                <h3 className="text-sm font-bold mb-1.5" style={{ color: "#404e5e" }}>{op.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{op.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- ICONS ---- */
function PliseIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {[4, 8, 12, 16, 20, 24].map((y, i) => (
        <rect key={i} x="3" y={y - 1} width="22" height="2.5" rx="1" fill={color} opacity={0.4 + i * 0.1} />
      ))}
    </svg>
  );
}
function GecegunduzIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {[3, 7, 11, 15, 19, 23].map((y, i) => (
        <rect key={i} x="3" y={y} width="22" height="2" rx="1" fill={i % 2 === 0 ? color : "#83bd81"} opacity={0.7} />
      ))}
    </svg>
  );
}
function YarikararIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="10" fill={color} opacity="0.15" />
      <path d="M14 4 A10 10 0 0 1 14 24 Z" fill={color} opacity="0.6" />
      <circle cx="14" cy="14" r="3" fill={color} />
    </svg>
  );
}
function BlackoutIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="4" fill={color} opacity="0.9" />
      <path d="M10 18 L14 10 L18 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function HoneycombIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {[[8,6],[16,6],[4,14],[12,14],[20,14],[8,22],[16,22]].map(([cx,cy],i) => (
        <polygon key={i} points={`${cx},${cy-4} ${cx+3.5},${cy-2} ${cx+3.5},${cy+2} ${cx},${cy+4} ${cx-3.5},${cy+2} ${cx-3.5},${cy-2}`} fill={color} opacity={0.3 + (i%3)*0.2} />
      ))}
    </svg>
  );
}
function SatenIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M4 14 Q9 6 14 14 Q19 22 24 14" stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M4 10 Q9 2 14 10 Q19 18 24 10" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
      <path d="M4 18 Q9 10 14 18 Q19 26 24 18" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
    </svg>
  );
}
function TulIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="4" fill={color} opacity="0.1" stroke={color} strokeWidth="1.5" />
      {[7,11,15,19].map(y => <line key={y} x1="7" y1={y} x2="21" y2={y} stroke={color} strokeWidth="1" strokeDasharray="2 2" />)}
    </svg>
  );
}
function KetenIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {[5,8,11,14,17,20,23].map((y,i) => <line key={i} x1={i%2===0?4:6} y1={y} x2={i%2===0?24:22} y2={y} stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity={0.5+i*0.07} />)}
      {[5,8,11,14,17,20,23].map((x,i) => <line key={`v${i}`} x1={x} y1="4" x2={x} y2="24" stroke={color} strokeWidth="0.75" strokeLinecap="round" opacity="0.2" />)}
    </svg>
  );
}
function BaskiliIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="22" height="22" rx="4" fill={color} opacity="0.08" stroke={color} strokeWidth="1" opacity2="0.3" />
      <circle cx="10" cy="10" r="3" fill={color} opacity="0.5" />
      <circle cx="18" cy="10" r="2" fill={color} opacity="0.3" />
      <circle cx="14" cy="17" r="3.5" fill={color} opacity="0.6" />
    </svg>
  );
}
function DesenliIcon({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="10" height="10" rx="2" fill={color} opacity="0.5" />
      <rect x="15" y="3" width="10" height="10" rx="2" fill={color} opacity="0.25" />
      <rect x="3" y="15" width="10" height="10" rx="2" fill={color} opacity="0.25" />
      <rect x="15" y="15" width="10" height="10" rx="2" fill={color} opacity="0.5" />
    </svg>
  );
}
function WhatsAppMini() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
