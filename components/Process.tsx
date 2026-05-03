export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Ölçü & Danışma",
      desc: "WhatsApp veya telefon üzerinden irtibat kurulur. Pencere tipi, kullanım alanı ve kumaş tercihi belirlenir. Uzman ekibimiz teknik kısıtları önceden bildirir.",
      detail: "Fotoğraf yeterlidir. Mobil uygulama ya da bant metre ile aldığınız tahmini ölçüyü gönderin; kesin ölçüyü birlikte doğrularız.",
    },
    {
      num: "02",
      title: "Teklif & Onay",
      desc: "Kumaş numunesi dijital olarak iletilir. Fiyat teklifi ölçü, model ve teslimat dahil hazırlanır. Gizli maliyet yoktur.",
      detail: "Avrupa müşterileri için EUR ve CHF fiyatlandırması mevcuttur. Kargo bedeli paket ağırlığı baz alınarak hesaplanır.",
    },
    {
      num: "03",
      title: "Üretim",
      desc: "Sipariş onayından sonra üretim başlar. Türkiye için ortalama 5–7, Avrupa siparişleri için 7–10 iş günü üretim süresi geçerlidir.",
      detail: "CNC kesim, ısıl presleme ve profil montajı aşamaları fotoğraflı ilerleme raporu ile belgelenir. Talep üzerine bildirim yapılır.",
    },
    {
      num: "04",
      title: "Kalite Kontrol",
      desc: "Her ürün, mekanizma testi, ölçü doğrulama ve görsel kalite kontrolünden geçer. EN 13120 uygunluğu teyit edilir.",
      detail: "Çocuk güvenliği fren testi ve yük testi kayıt altına alınır. Ret oranımız yüzde birden düşüktür.",
    },
    {
      num: "05",
      title: "Paketleme & Kargo",
      desc: "Ürün, köpük tampon ve karton kutu kombinasyonuyla korunur. Avrupa kargoları barkodlu takip sistemiyle gönderilir.",
      detail: "DHL Express, UPS veya FedEx ile 4–10 iş günü içinde kapıya teslim. Kargo takip numarası sipariş günü iletilir.",
    },
    {
      num: "06",
      title: "Montaj & Teslim",
      desc: "Türkiye'de yetkili ekiplerimiz ürünü yerine monte eder. Avrupa'da detaylı montaj kılavuzu ve video rehber eklenir.",
      detail: "Montaj ortalama 30–45 dakika sürer. Vidasız yapıştırıcı seçeneği de mevcuttur; duvar delmeye gerek kalmaz.",
    },
  ];

  return (
    <section id="surec" className="section-pad bg-white" aria-labelledby="surec-baslik">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
          >
            Sipariş Süreci
          </span>
          <h2
            id="surec-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            Nasıl Çalışıyoruz?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            İlk mesajdan montaj gününe kadar her adım netlik içinde ilerler. Sizi yormaz,{" "}
            sizi bilgilendiririz. <strong style={{ color: "#404e5e" }}>Fenetre Systems</strong> iletişim hattı her süreçte açıktır.
          </p>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative rounded-2xl p-7 border group hover:shadow-lg transition-all duration-300"
              style={{
                borderColor: "rgba(131,189,129,0.22)",
                background: i % 2 === 0 ? "white" : "linear-gradient(145deg,#f8fdf8,#ffffff)",
              }}
            >
              {/* STEP NUMBER */}
              <div
                className="text-5xl font-black mb-4 leading-none"
                style={{ color: "rgba(131,189,129,0.18)", fontFamily: "'Playfair Display', serif" }}
              >
                {step.num}
              </div>

              {/* CONNECTOR DOT */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center mb-4 text-white text-xs font-bold"
                style={{ backgroundColor: "#83bd81" }}
              >
                {step.num}
              </div>

              <h3 className="text-base font-bold mb-3" style={{ color: "#404e5e" }}>
                {step.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">{step.desc}</p>
              <p className="text-xs text-gray-500 leading-relaxed border-t pt-3" style={{ borderColor: "rgba(131,189,129,0.2)" }}>
                {step.detail}
              </p>
            </div>
          ))}
        </div>

        {/* RICH CONTENT */}
        <div className="rich-content mt-16 max-w-4xl mx-auto">
          <h2>
            <a href="#urunler" style={{ color: "#404e5e", textDecoration: "none" }}>
              Plise Perde
            </a>{" "}
            Siparişinde Dikkat Edilmesi Gerekenler
          </h2>
          <p>
            Yanlış ölçü, üretim sonrası düzeltilemez. Bu yüzden ölçü aşaması her şeyden önce gelir.{" "}
            <strong>Milimetre hassasiyeti</strong>, nihai ürünün pencerenize mükemmel oturmasını doğrudan belirler.{" "}
            Montaj tarafı (cam üzeri mi, kasa içi mi) net olmadan sipariş verilmemesi önemle tavsiye edilir.
          </p>
          <p>
            Renk ve doku seçiminde dijital katalog yeterli olmayabilir. <em>Fiziksel kumaş numunesi</em> talebi ücretsiz karşılanır.{" "}
            Özellikle Avrupa siparişlerinde kargo öncesi numune onayı süreci hızlandırır, hayal kırıklığını önler.
          </p>

          <h3>Sık Yapılan Hatalar ve Çözümleri</h3>
          <ul>
            <li><strong>Hata:</strong> Tek noktadan ölçü almak — <em>Çözüm:</em> En az üç noktadan ölçün, küçük olanı baz alın.</li>
            <li><strong>Hata:</strong> Kasa içi ve kasa dışı montajı karıştırmak — <em>Çözüm:</em> Fotoğraf gönderin, ekip belirlesin.</li>
            <li><strong>Hata:</strong> Ekrana göre renk seçmek — <em>Çözüm:</em> Fiziksel numune isteyin.</li>
            <li><strong>Hata:</strong> Mekanizma tipi belirtmemek — <em>Çözüm:</em> Manuel, yaylı veya motorlu seçeneği net ifade edin.</li>
          </ul>

          <h3>Avrupa Müşterileri İçin Özel Bilgi</h3>
          <p>
            <u>Almanya, Hollanda, Belçika, Fransa, Avusturya ve İsviçre</u> başta olmak üzere tüm AB ülkelerine DDP (Gümrük ve Vergiler Dahil) teslimat seçeneği sunulmaktadır.{" "}
            Ek gümrük maliyeti oluşmaz; tüm vergi yükümlülükleri Fenetre tarafından karşılanır.{" "}
            Teslimat belgesi ve fatura EUR cinsinden düzenlenir.
          </p>

          <table>
            <thead>
              <tr>
                <th>Teslimat Bölgesi</th>
                <th>Tahmini Süre</th>
                <th>Kargo Yöntemi</th>
                <th>Takip</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Türkiye</td><td>2–3 iş günü</td><td>Yetkili kurye</td><td>SMS + link</td></tr>
              <tr><td>Almanya / Avusturya</td><td>4–6 iş günü</td><td>DHL Express</td><td>Canlı takip</td></tr>
              <tr><td>Fransa / Belçika</td><td>5–7 iş günü</td><td>UPS / DHL</td><td>Canlı takip</td></tr>
              <tr><td>Hollanda / İsviçre</td><td>4–6 iş günü</td><td>DHL Express</td><td>Canlı takip</td></tr>
              <tr><td>Diğer AB Ülkeleri</td><td>6–10 iş günü</td><td>FedEx / DHL</td><td>Canlı takip</td></tr>
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20sipari%C5%9F%20s%C3%BCreci%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WhatsAppIcon />
            Sipariş Sürecini Başlat
          </a>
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
