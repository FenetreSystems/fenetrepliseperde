export default function Markets() {
  const euCountries = [
    { flag: "🇩🇪", name: "Almanya", city: "Berlin, Münih, Hamburg", info: "En yüksek satış hacmimizin gerçekleştiği ülke. Plissee adıyla tanınan sistem, Alman konutlarında aranan bir çözüm hâline gelmiştir.", lang: "Plissee Rollo" },
    { flag: "🇳🇱", name: "Hollanda", city: "Amsterdam, Rotterdam", info: "Geniş pencereli Hollanda mimarisine mükemmel uyum sağlayan plise perdelerimiz; hem ışık kontrolü hem de enerji tasarrufu sağlar.", lang: "Plissé Gordijn" },
    { flag: "🇧🇪", name: "Belçika", city: "Brüksel, Gent, Antwerp", info: "İkili dil ortamında hem Flamanlı hem Fransız müşterilere hizmet veren distribütörlerimiz aktif biçimde çalışmaktadır.", lang: "Store Plissé" },
    { flag: "🇫🇷", name: "Fransa", city: "Paris, Lyon, Marsilya", info: "Estetik beklentisi yüksek Fransız tüketicisi için saten ve desenli plise modeller ön planda talep görmektedir.", lang: "Store Plissé" },
    { flag: "🇦🇹", name: "Avusturya", city: "Viyana, Salzburg, Graz", info: "Alp ikliminin getirdiği sert kış koşulları, honeycomb plise perdenin enerji tasarruf avantajını burada özellikle ön plana çıkarmaktadır.", lang: "Plissee" },
    { flag: "🇨🇭", name: "İsviçre", city: "Zürih, Cenevre, Bern", info: "Premium segment tercihiyle öne çıkan İsviçre müşterisi, saten ve keten modellere yoğun ilgi göstermektedir. CHF fiyatlandırması mevcuttur.", lang: "Plissee Vorhang" },
    { flag: "🇸🇪", name: "İsveç", city: "Stockholm, Göteborg", info: "Skandinav minimalizmiyle örtüşen keten plise modeller, İsveç pazarında artan talep görmektedir.", lang: "Plissé Gardin" },
    { flag: "🇩🇰", name: "Danimarka", city: "Kopenhag, Aarhus", info: "Scandi tasarım estetiğini benimseyen Danimarkalı tüketiciler doğal doku ağırlıklı modelleri tercih etmektedir.", lang: "Plissé Gardin" },
    { flag: "🇮🇹", name: "İtalya", city: "Milano, Roma, Floransa", info: "Dekoratif ağırlıklı taleplerin yoğun olduğu İtalya'da baskılı ve desenli plise modeller öne çıkmaktadır.", lang: "Tenda Plissé" },
    { flag: "🇪🇸", name: "İspanya", city: "Madrid, Barselona", info: "Yüksek güneş ışınımı nedeniyle blackout ve yarı karartma modeller İspanya'da yoğun talep almaktadır.", lang: "Persiana Plisada" },
    { flag: "🇵🇱", name: "Polonya", city: "Varşova, Krakov", info: "Hızla büyüyen konut sektörüyle birlikte plise perde talebi artmaktadır. Uygun fiyatlı standart modeller ön plandadır.", lang: "Plisa" },
    { flag: "🇬🇧", name: "İngiltere", city: "Londra, Manchester", info: "Brexit sonrası lojistik değişikliklerine rağmen hizmet sürdürülmektedir. Teslimat süresi 6–9 iş günüdür.", lang: "Pleated Blind" },
  ];

  const trRegions = [
    { region: "İstanbul", desc: "En büyük hizmet bölgemiz. Anadolu ve Avrupa yakasında montaj ekiplerimiz aktif." },
    { region: "Kocaeli / Gebze", desc: "Fabrika merkezimiz; teslim süresi en kısa bölgedir." },
    { region: "Ankara", desc: "Başkent ve çevre ilçelerde yetkili montaj." },
    { region: "İzmir", desc: "Ege bölgesi için ekip çalışmaktadır." },
    { region: "Bursa / Sakarya", desc: "Marmara geneline uzanan hizmet ağı." },
    { region: "Tüm Türkiye", desc: "Kargo ile demonte teslimat + video montaj rehberi." },
  ];

  return (
    <section id="hizmet-bolgesi" className="section-pad" style={{ background: "linear-gradient(180deg,#f4faf4 0%,#ffffff 100%)" }} aria-labelledby="bolge-baslik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
          >
            Hizmet Bölgelerimiz
          </span>
          <h2
            id="bolge-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            Türkiye'den Avrupa'ya
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            <strong style={{ color: "#404e5e" }}>Fenetre Systems</strong>,{" "}
            <a href="#hizmet-bolgesi" style={{ color: "#83bd81", fontWeight: 600, textDecoration: "underline", textDecorationColor: "#83bd81", textUnderlineOffset: "3px" }}>
              plise perde
            </a>{" "}
            üretimini Gebze'de gerçekleştirerek Türkiye'nin tamamına montaj dahil, Avrupa'nın 32 ülkesine ise kapıya teslim hizmet vermektedir.{" "}
            Her ülkenin yerel piyasa dinamiğine göre farklı ürün önerileri hazırlanır.
          </p>
        </div>

        {/* EUROPE COUNTRIES */}
        <div className="mb-16">
          <h3 className="text-xl font-bold mb-6 text-center" style={{ color: "#404e5e", fontFamily: "'Playfair Display', serif" }}>
            Avrupa Hizmet Haritası
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {euCountries.map((c) => (
              <div
                key={c.name}
                className="eu-flag rounded-xl p-5 border"
                style={{ borderColor: "rgba(131,189,129,0.2)", background: "white" }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl" role="img" aria-label={c.name}>{c.flag}</span>
                  <div>
                    <div className="font-bold text-sm" style={{ color: "#404e5e" }}>{c.name}</div>
                    <div className="text-xs text-gray-500">{c.city}</div>
                  </div>
                  <span
                    className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
                  >
                    {c.lang}
                  </span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">{c.info}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-gray-500 mt-6">
            Listede bulunmayan ülkeler dahil{" "}
            <strong style={{ color: "#404e5e" }}>tüm Avrupa ülkelerine</strong> teslimat yapılmaktadır.{" "}
            <a href="https://wa.me/905403363873" target="_blank" rel="noopener noreferrer" style={{ color: "#83bd81", fontWeight: 600 }}>
              Ülkenizi sormak için WhatsApp'tan yazın →
            </a>
          </p>
        </div>

        {/* TURKEY */}
        <div className="mb-16">
          <h3 className="text-xl font-bold mb-6 text-center" style={{ color: "#404e5e", fontFamily: "'Playfair Display', serif" }}>
            Türkiye Hizmet Bölgeleri
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trRegions.map((r) => (
              <div
                key={r.region}
                className="flex items-start gap-4 rounded-xl p-5 border"
                style={{ borderColor: "rgba(131,189,129,0.2)", background: "#f8fdf8" }}
              >
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: "#83bd81" }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-sm mb-1" style={{ color: "#404e5e" }}>{r.region}</div>
                  <p className="text-xs text-gray-600 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RICH CONTENT */}
        <div className="rich-content max-w-4xl mx-auto">
          <h2>
            Avrupa'ya{" "}
            <a href="#urunler" style={{ color: "#83bd81", textDecoration: "none", fontWeight: 700 }}>
              Plise Perde
            </a>{" "}
            Gönderimi: Nasıl Çalışır?
          </h2>
          <p>
            Türkiye'den Avrupa'ya ürün göndermek karmaşık görünebilir; ama Fenetre'nin kurguladığı sistem bunu son derece basit hâle getirir.{" "}
            <strong>Gümrük işlemleri, DDP (Delivered Duty Paid)</strong> modeliyle yürütülür.{" "}
            Yani siz kapınızı açtığınızda yalnızca paketinizi teslim alırsınız; ek ücret, vergi bildirimi yoktur.
          </p>
          <p>
            Ürünler <em>Avrupa standartlarında paketlenmiş</em> demonte hâlde gönderilir. Köpük tampon, profil koruyucu kılıf ve neme dayanıklı dış kutu kombinasyonu; ürünün nakliye boyunca zarar görmesini önler.{" "}
            <u>Kargo barkodu ve canlı takip linki</u>, siparişin onaylandığı gün e-posta ile iletilir.
          </p>

          <h3>Sık Tercih Edilen Avrupa Ülkelerinde Özellikler</h3>
          <table>
            <thead>
              <tr>
                <th>Ülke</th>
                <th>Yerel Adı</th>
                <th>En Çok Talep Edilen Model</th>
                <th>Tahmini Teslimat</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>🇩🇪 Almanya</td><td>Plissee</td><td>Honeycomb / Blackout</td><td>4–6 gün</td></tr>
              <tr><td>🇳🇱 Hollanda</td><td>Plissé Gordijn</td><td>Tül / Gece Gündüz</td><td>4–6 gün</td></tr>
              <tr><td>🇧🇪 Belçika</td><td>Store Plissé</td><td>Yarı Karartma</td><td>5–7 gün</td></tr>
              <tr><td>🇫🇷 Fransa</td><td>Store Plissé</td><td>Saten / Desenli</td><td>5–7 gün</td></tr>
              <tr><td>🇦🇹 Avusturya</td><td>Plissee</td><td>Honeycomb</td><td>4–5 gün</td></tr>
              <tr><td>🇨🇭 İsviçre</td><td>Plissee Vorhang</td><td>Saten / Keten</td><td>4–6 gün</td></tr>
            </tbody>
          </table>

          <h3>Pazar Payı Gelişimi</h3>
          <p>
            Avrupa plise perde pazarı, yıllık yaklaşık yüzde sekiz büyüme hızıyla genişlemektedir.{" "}
            Enerji verimliliği odaklı Avrupa Birliği direktifleri, <strong>honeycomb plise perde</strong> talebini hızla artırmaktadır.{" "}
            Akıllı ev entegrasyonuyla birlikte motorlu plise perde çözümlerine olan ilgi de her yıl önemli ölçüde yükselmektedir.
          </p>
          <ul>
            <li>Avrupa konut plise perde pazarı büyüklüğü: <strong>4,2 milyar EUR</strong> (2024 tahmini)</li>
            <li>Yıllık büyüme oranı: <strong>%7,8 CAGR</strong></li>
            <li>Türkiye üretim payı: Avrupa ithalat hacminin yaklaşık <strong>%18'i</strong></li>
            <li>En hızlı büyüyen segment: <strong>Honeycomb cellular</strong> (enerji yalıtım direktifi etkisi)</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
