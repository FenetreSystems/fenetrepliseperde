"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Plise perde nedir, nasıl çalışır?",
    a: "Plise perde; özel ısıl presleme işlemiyle kalıcı katlama verilen kumaşın, alüminyum üst ve alt raylar arasında yay ya da kord mekanizmasıyla yukarı-aşağı hareket ettiği bir iç pencere sistemidir. Akordeon benzeri katlanma yapısı sayesinde tamamen açıldığında yalnızca birkaç santimetre alan kaplar; tamamen kapandığında pencereyi eksiksiz örter. Camdan kasaya, kasadan duvara kadar farklı montaj seçenekleri mevcuttur."
  },
  {
    q: "Fenetre plise perde ile piyasadaki diğer markalar arasındaki fark nedir?",
    a: "Fenetre Systems, üretimden teslimatı tek elden yürüten bir üretici firmadır; aracısız satış yapılır. Her ürün sipariş bazlı ve o pencereye özgü ölçüde üretilir. Kumaşlarımız Oeko-Tex Standart 100 sertifikalıdır; mekanizmalar EN 13120 Avrupa standardına uygun test edilmiştir. Rakip markalarda sıkça görülen standart raf ürünü mantığı burada geçersizdir."
  },
  {
    q: "Avrupa'ya gönderilen ürünlerde gümrük vergisi ödüyor muyum?",
    a: "Hayır. Avrupa gönderilerinde DDP (Delivered Duty Paid) modeli uygulanır. Gümrük vergisi, KDV uyum yükümlülüğü ve ithalat beyannameleri Fenetre Systems tarafından karşılanır. Kapınıza gelen paketi teslim alırken herhangi bir ek ödeme talep edilmez."
  },
  {
    q: "Yanlış ölçü verirsem ne olur?",
    a: "Sipariş onayından önce ölçü doğrulama yapılır. Ekibimiz size gönderdiğiniz ölçüleri kontrol eder ve varsa tutarsızlık için öneride bulunur. Onay sonrasında başlayan üretim aşamasında değişiklik yapılamadığından, doğrulama süreci kritik öneme sahiptir. Türkiye içi siparişlerde gerekirse yerinde ölçü alma hizmeti de sunulmaktadır."
  },
  {
    q: "Avrupa'ya teslimat süresi ne kadar?",
    a: "Almanya, Avusturya ve Hollanda için ortalama 4–6 iş günü; Fransa, Belçika ve İspanya için 5–7 iş günü; diğer AB ülkeleri için 6–10 iş günü geçerlidir. Süre, üretim tamamlandıktan sonraki kargo sürecidir. Üretim süresi de dahil toplam bekleme 10–18 iş günüdür. Kargo barkod numarası e-posta ile iletilir; DHL / UPS / FedEx hattında canlı takip yapılır."
  },
  {
    q: "Montajı ben yapabilir miyim?",
    a: "Evet. Avrupa siparişlerinde ürün demonte gönderilir; pakete adım adım görsel montaj kılavuzu eklenir. Ortalama montaj süresi 30–45 dakikadır ve özel beceri gerektirmez. Türkiye içi siparişlerde montaj ekibimiz dahil teslim seçeneği tercih edilebilir. Vidasız yapıştırıcı raylar da mevcuttur; bu seçenekte duvar delinmez."
  },
  {
    q: "Blackout plise perde gerçekten tüm ışığı engelliyor mu?",
    a: "Blackout kumaş yüzde doksan sekiz ila doksan dokuz oranında ışık engelleme sağlar. Tam sıfır karanlık için rayların yan sızdırmazlık profillerinin de blackout versiyonla sipariş edilmesi önerilir. Yanlardan sızan ince ışık şeridi teorik olarak mümkündür; yüzde yüz karanlık için özel sızdırmaz yan profil eklemek yeterlidir."
  },
  {
    q: "Honeycomb plise perde gerçekten enerji tasarrufu sağlıyor mu?",
    a: "Evet. Çift hücreli honeycomb kumaş, cam ile oda arasında durağan hava katmanı oluşturur. Bağımsız enerji laboratuvar testleri, ısı transferinde yüzde otuz beş ila kırk azalma ölçümlemiştir. Bu, özellikle geniş cam yüzeylerde kış aylarında kalorifer tüketimini ve yaz aylarında klima yükünü doğrudan azaltır. Avrupa enerji sertifikasyonu başvurularında bu ürün katkıda bulunabilir."
  },
  {
    q: "Kaç yıl garanti verilmektedir?",
    a: "Mekanizma ve profil için 2 yıl ürün garantisi verilmektedir. Kumaş için imalat kusuru kapsamında 1 yıl garanti geçerlidir. Doğal aşınma, yanlış montaj veya harici hasar garanti kapsamı dışındadır. Garanti süreci boyunca gerekli parça değişimi ücretsiz yapılır."
  },
  {
    q: "Temizlik ve bakım nasıl yapılır?",
    a: "Hafif toz için kuru mikrofiber bez yeterlidir. Derin temizlik gerektiğinde ılık suda çok az nötr deterjanla nemlendirilmiş bez kullanılır; kumaş ıslatılmaz, hafifçe silinir. Yıkama makinesi önerilmez; kumaşın katlama formu bozulabilir. Anti-statik özellikli modeller toz tutma eğilimini azaltır. Ayda bir kez hafif temizlik yeterlidir."
  },
  {
    q: "Cam balkon ve eğimli pencereye uygulanabiliyor mu?",
    a: "Evet. Cam balkon sistemlerine özel çerçeve içi veya kasaya monte profiller üretilmektedir. Eğimli çatı pencereleri için 15 ila 60 derece eğime uygun özel ray sistemi mevcuttur; bu sistemde kord yerine sabit gergi teli kullanılır. Velux ve Roto gibi çatı penceresi markalarıyla uyumlu ölçüler de üretilebilmektedir."
  },
  {
    q: "Motorlu plise perde seçeneği var mı?",
    a: "Evet. DC motorlu sistem, akıllı ev entegrasyonuna (Google Home, Amazon Alexa, Apple HomeKit) uyumludur. Uzaktan kumanda ve zamanlayıcı desteği sunar. Motorlu versiyon için kurulum süresi biraz daha uzundur; elektrik bağlantısı gerektirir. Fiyatlandırma standart mekanizmaya kıyasla yaklaşık 2–2,5 kat daha yüksektir."
  },
  {
    q: "Bayilik veya toptan satış imkânı var mı?",
    a: "Evet. Türkiye ve Avrupa'da yetkili bayi ağı sürekli genişlemektedir. Bayilik başvurusu için WhatsApp üzerinden iletişime geçilmesi yeterlidir; bayilik koşulları ve fiyat listeleri gizlilik taahhüdü karşılığında iletilir."
  },
  {
    q: "Fenetre plise perde için özel ölçü üst sınırı var mı?",
    a: "Standart tek parça için maksimum genişlik 250 cm, yükseklik 300 cm'dir. Daha büyük açıklıklar için çift parça yan yana montaj çözümü uygulanır; merkez birleşim profili ile görsel bütünlük sağlanır. Minimum genişlik 15 cm, minimum yükseklik 20 cm olarak belirlenmiştir."
  },
  {
    q: "Gece gündüz plise perde ile standart plise perde arasındaki fark nedir?",
    a: "Standart plise perde tek kumaş katmanından oluşur ve sabit bir ışık geçirgenliği sunar. Gece gündüz model, aynı ray içinde biri şeffaf diğeri karartma olmak üzere iki ayrı kumaş içerir. Her kumaş bağımsız hareket eder; gündüz sadece şeffaf katman kullanılır, gece karartma katmanı kapatılır. Bu esneklik sayesinde tek pencere birden fazla ihtiyaca yanıt verir."
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="sss" className="section-pad" style={{ background: "linear-gradient(180deg,#ffffff 0%,#f4faf4 100%)" }} aria-labelledby="sss-baslik">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(131,189,129,0.12)", color: "#529050" }}
          >
            Sıkça Sorulan Sorular
          </span>
          <h2
            id="sss-baslik"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-5"
            style={{ fontFamily: "'Playfair Display', serif", color: "#404e5e" }}
          >
            Merak Ettikleriniz
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto leading-relaxed">
            <a href="#urunler" style={{ color: "#83bd81", fontWeight: 600, textDecoration: "underline", textDecorationColor: "#83bd81", textUnderlineOffset: "3px" }}>
              Pliseli perde
            </a>{" "}
            konusunda en sık sorulan sorular ve doyurucu yanıtlar aşağıda derlenmiştir.{" "}
            Cevap bulamadığınız bir soru için <strong style={{ color: "#404e5e" }}>WhatsApp hattımız</strong> açıktır.
          </p>
        </div>

        {/* FAQ ITEMS — accordion like a plise blind itself */}
        <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
          {faqs.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                className="rounded-xl border overflow-hidden transition-all duration-300"
                style={{
                  borderColor: isOpen ? "#83bd81" : "rgba(131,189,129,0.2)",
                  boxShadow: isOpen ? "0 4px 20px rgba(131,189,129,0.12)" : "none",
                }}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  style={{ background: isOpen ? "linear-gradient(135deg,#f4faf4,#ffffff)" : "white" }}
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base pr-4 leading-snug" style={{ color: "#404e5e" }} itemProp="name">
                    {faq.q}
                  </span>
                  <div
                    className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300"
                    style={{
                      backgroundColor: isOpen ? "#83bd81" : "rgba(131,189,129,0.12)",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isOpen ? "white" : "#83bd81"} strokeWidth="2.5" strokeLinecap="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{ maxHeight: isOpen ? "600px" : "0" }}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <div className="px-5 pb-5 border-t" style={{ borderColor: "rgba(131,189,129,0.15)" }}>
                    <p className="text-sm text-gray-600 leading-relaxed mt-4" itemProp="text">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div
          className="mt-12 rounded-2xl p-8 text-center"
          style={{ background: "linear-gradient(135deg,rgba(131,189,129,0.1),rgba(64,78,94,0.06))", border: "1px solid rgba(131,189,129,0.25)" }}
        >
          <p className="text-base font-semibold mb-2" style={{ color: "#404e5e" }}>
            Sorunuzun yanıtını bulamadınız mı?
          </p>
          <p className="text-sm text-gray-600 mb-6">
            Ekibimiz hafta içi 08:00–18:00, Cumartesi 09:00–15:00 saatleri arasında WhatsApp ve telefon ile ulaşılabilir durumdadır.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/905403363873?text=Merhaba%2C%20plise%20perde%20hakk%C4%B1nda%20sorum%20var."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon />
              WhatsApp'tan Sor
            </a>
            <a href="tel:+905403363873" className="btn-secondary">
              <PhoneIcon />
              +90 540 336 38 73
            </a>
          </div>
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.01 2.18 2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.13v2.79z" />
    </svg>
  );
}
