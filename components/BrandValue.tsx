"use client";
export default function BrandValue() {
  const values = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <path d="M10 17 L14 21 L22 12" stroke="#83bd81" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Ölçüye Özel Üretim",
      desc: "Her sipariş, müşterinin pencere boyutuna göre sıfırdan üretilir. Standart raf ürünü satmıyoruz; her perde, özel bir proje olarak ele alınır.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <rect x="10" y="10" width="12" height="14" rx="2" fill="none" stroke="#83bd81" strokeWidth="1.8" />
          <line x1="13" y1="15" x2="19" y2="15" stroke="#83bd81" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="13" y1="18" x2="17" y2="18" stroke="#83bd81" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      title: "Belgelenmiş Kalite",
      desc: "EN 13120 Avrupa İç Perde Standardı uygunluğu, çocuk güvenliği testleri ve Oeko-Tex kumaş sertifikası; tüm belgeler talep üzerine iletilir.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <path d="M16 9 L16 16 L20 20" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" fill="#83bd81" opacity="0.3" />
        </svg>
      ),
      title: "Hızlı Üretim & Teslimat",
      desc: "Türkiye için 5–7 iş günü üretim; Avrupa'ya 4–10 günlük ekspres kargo. Takip kodu ve teslim bildirimi standart hizmetimizdir.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <path d="M12 10 C12 10 10 13 10 16 C10 19.3 12.7 22 16 22 C19.3 22 22 19.3 22 16 C22 13 20 10 20 10" stroke="#83bd81" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="9" x2="16" y2="14" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: "Montaj Dahil Teslim",
      desc: "Türkiye genelinde ürünler demonte biçimde değil, profesyonel ekiplerimizce monte edilerek teslim edilir. Avrupa için detaylı kurulum kılavuzu eklenir.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <path d="M10 16 C10 16 13 11 16 11 C19 11 22 16 22 16 C22 16 19 21 16 21 C13 21 10 16 10 16Z" stroke="#83bd81" strokeWidth="1.8" fill="none" />
          <circle cx="16" cy="16" r="2.5" fill="#83bd81" opacity="0.7" />
        </svg>
      ),
      title: "Şeffaf Fiyatlandırma",
      desc: "Gizli maliyet yok. Ölçü, kumaş seçimi ve nakliye dahil tüm rakamlar tek bir teklifte, açık biçimde sunulur.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#83bd8118" stroke="#83bd81" strokeWidth="1.5" />
          <path d="M16 9 L17.5 13.5 L22 13.5 L18.5 16.5 L20 21 L16 18.5 L12 21 L13.5 16.5 L10 13.5 L14.5 13.5 Z" fill="#83bd81" opacity="0.7" />
        </svg>
      ),
      title: "Marka Güvencesi",
      desc: "Fenetre Systems; kumaştan profile, mekanizmadan ambalaja kadar tüm bileşenlerinde aynı markayı taşır. Her ürün, kaynağı doğrulanmış malzemeyle üretilir.",
    },
  ];

  return (
    <section id="marka-degeri" className="section-pad pleat-bg" aria-labelledby="marka-baslik" style={{ background: "linear-gradient(180deg, #ffffff 0%, #f4faf4 100%)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
          >
            Neden Fenetre?
          </span>
          <h2
            id="marka-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            Marka Değerimiz
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Bir <strong style={{ color: "#404e5e" }}>plise perde</strong> yalnızca kumaştan ibaret değildir.{" "}
            Arkasında bir üretim felsefesi, bir kalite taahhüdü ve sizi tanıyan bir ekip olması gerekir.{" "}
            <em>Fenetre bu bütünü temsil eder.</em>
          </p>
        </div>

        {/* VALUES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {values.map((v, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 transition-all duration-300 hover:shadow-xl group"
              style={{
                background: "white",
                border: "1px solid rgba(131,189,129,0.2)",
              }}
            >
              <div className="mb-5">{v.icon}</div>
              <h3 className="text-base font-bold mb-3" style={{ color: "#404e5e" }}>
                {v.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* RICH CONTENT */}
        <div className="rich-content grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2>
              Türkiye'den Üretilen{" "}
              <a href="#urunler" style={{ color: "#83bd81", textDecoration: "none", fontWeight: 700 }}>
                Pliseli Perde
              </a>{" "}
              Neden Tercih Ediliyor?
            </h2>
            <p>
              Gebze organize sanayi bölgesi, Türkiye'nin en önemli üretim merkezlerinden biridir.{" "}
              <strong>Liman erişiminden</strong> hammadde tedarik zincirine kadar her avantaj, bu noktada bir araya gelmiştir.
              Avrupa'ya olan coğrafi yakınlık, teslimat sürelerini rakip pazarlara kıyasla belirgin biçimde kısaltır.
            </p>
            <p>
              Tekstil sektöründe Türkiye'nin güçlü geçmişi, <em>plise perde kumaşı</em> üretiminde de kendini gösterir.
              İplik kalitesinden dokuma yoğunluğuna, boyama hassasiyetinden son katman apresine kadar zincirin her halkasında <u>Avrupa standartlarını karşılayan</u> prosesler işletilmektedir.
            </p>

            <h3>Fabrikadan Kapıya Üretim Zinciri</h3>
            <ul>
              <li>Hammadde tedariki — sertifikalı polyester ve doğal lif tedarikçileri</li>
              <li>Kumaş dokuma — yüksek çözünürlüklü Jacquard tezgâhları</li>
              <li>Isıl presleme — plisaj derinliği 20 mm, 25 mm veya 32 mm seçenekleri</li>
              <li>Apre & kaplama — UV, antibakteriyel, anti-statik finisaj</li>
              <li>Kesim & profil montajı — CNC hassasiyetli alüminyum kesim</li>
              <li>Kalite kontrolü — her ürün EN 13120 kriterlerine göre test edilir</li>
              <li>Paketleme — Avrupa kargo standartlarına uygun koruyucu paket</li>
            </ul>
          </div>

          <div>
            <h2>Fenetre Systems Sayılarla</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { val: "10+", label: "Yıl Sektör Deneyimi" },
                { val: "50K+", label: "Teslim Edilen Ürün" },
                { val: "32", label: "Hizmet Verilen Ülke" },
                { val: "98%", label: "Müşteri Memnuniyeti" },
                { val: "4–10", label: "Gün Avrupa Teslim" },
                { val: "100+", label: "Renk & Desen Seçeneği" },
              ].map((stat) => (
                <div key={stat.label} className="stat-card">
                  <div
                    className="text-3xl font-extrabold mb-1"
                    style={{ color: "#83bd81", fontFamily: "'Inter', sans-serif" }}
                  >
                    {stat.val}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <h3>Kalite Standartları</h3>
            <table>
              <thead>
                <tr>
                  <th>Standart / Sertifika</th>
                  <th>Kapsam</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>EN 13120</td><td>İç perde mekanik güvenlik</td></tr>
                <tr><td>EN 13501</td><td>Yangın reaksiyon sınıfı</td></tr>
                <tr><td>Oeko-Tex Std. 100</td><td>Zararlı madde sınırları</td></tr>
                <tr><td>CE İşareti</td><td>AB piyasa uygunluğu</td></tr>
                <tr><td>Çocuk Güvenliği</td><td>Kord ve fren mekanizması</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
