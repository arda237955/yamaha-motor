# Yamaha Motor Türkiye Vitrini (`yamaha-motor-vitrin`)

**Ders:** MBLP213 Web Programlama (2026–2027 Güz Dönem Sonu Projesi)  
**Kurum:** T.C. İstanbul Arel Üniversitesi — Bilgisayar Programcılığı Programı

## Projenin Amacı
Daha önce C# Windows Forms masaüstü uygulaması (`YamahaWebTasarim`) olarak tasarlanan Yamaha Motor vitrini, **MBLP213 Web Programlama** final rubriğine uygun biçimde modern, çok sayfalı ve mobil uyumlu (responsive) bir web uygulamasına dönüştürülmüştür. Kullanıcılar 6 farklı segmentteki **18 Yamaha motosiklet modelini** inceleyebilir, ehliyet sınıfına göre model önerisi alabilir, garaj/karşılaştırma listesi oluşturabilir ve test sürüşü talebi gönderebilir.

## Canlı Site (GitHub Pages)
- **Canlı Demo:** `https://KULLANICI-ADINIZ.github.io/yamaha-motor-vitrin/` *(GitHub Pages açıldıktan sonra kendi bağlantınızla güncelleyin)*

## Öne Çıkan Özellikler
- **4 Sayfalı Semantik HTML5 Yapısı:** `index.html`, `urunler.html`, `hakkimizda.html`, `iletisim.html` (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`).
- **Mobil Uyumlu (Responsive) Tasarım:** Harici `css/style.css` dosyasında Flexbox, CSS Grid, CSS değişkenleri, karanlık/aydınlık tema desteği ve `@media` sorguları ile mobil hamburger menü.
- **18 Modellik Dinamik Katalog:** JavaScript nesne dizisi (`MODELLER`) üzerinden kategori filtresi (`click`), ehliyet filtresi (`change`), canlı arama (`input`), cc/fiyat/isim sıralama ve model detay penceresi.
- **Ehliyet & Sürüş Tarzı Model Önerici:** Ana sayfada A1/A2/A ehliyet ve kategori seçimine göre uygun Yamaha modellerini dinamik hesaplayan etkileşimli araç.
- **Form Doğrulama & Harita:** İletişim sayfasında Ad Soyad, E-posta, Telefon (regex), Model/Konu, Mesaj uzunluğu ve onay kutusu doğrulaması ile Ataşehir/İstanbul gömülü haritası.
- **Kalıcı Depolama (`localStorage`):** Garajım (karşılaştırma listesi), favoriler, karanlık/aydınlık tema seçimi ve gönderilen iletişim talepleri sayfa yenilense bile korunur.

## Kullanılan Teknolojiler
- HTML5 (Semantik etiketler & ARIA erişilebilirlik)
- CSS3 (Flexbox, CSS Grid, Custom Properties, Responsive Media Queries)
- JavaScript (ES6+, DOM, Events, `localStorage`)

## Klasör Yapısı
```text
yamaha-motor-vitrin/
├── index.html
├── urunler.html
├── hakkimizda.html
├── iletisim.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── logo.svg
    ├── anasayfa-banner.jpg
    ├── ilkyamaha.jpg
    └── motors/
        └── (18 adet Yamaha model fotoğrafı .jpg)
```

## Ekran Görüntüleri
*(Canlı siteye aldıktan sonra masaüstü ve mobil ekran görüntülerini `images/` klasörüne ekleyip aşağıdaki satırları güncelleyin.)*

```markdown
![Ana Sayfa Masaüstü](images/ekran-masaustu.png)
![Modeller Mobil](images/ekran-mobil.png)
```

## Ne Yapmak İstedim, Hangi Zorlukla Karşılaştım, Nasıl Çözdüm?
- **Ne yapmak istedim?** Önceki C# Windows Forms projemdeki 18 Yamaha modelini, tema renklerini ve marka metinlerini koruyarak tarayıcıda ve mobilde hızlı çalışan tam etkileşimli bir web vitrinine dönüştürmek istedim.
- **Hangi zorlukla karşılaştım?** Orijinal klasördeki ana sayfa banner görseli (`anasayfa-banner.png`) 8K çözünürlükte ve **8,1 MB** boyutundaydı; ayrıca 18 motosiklet fotoğrafı farklı en/boy oranlarına (kare ve yatay) sahipti.
- **Nasıl çözdüm?** Banner görselini kalite kaybı olmadan 1920×1080 JPEG formatına optimize ederek dosya boyutunu 8,1 MB'tan ~200 KB seviyesine düşürdüm. Tüm motor kartlarında sabit yükseklikli beyaz stüdyo çerçevesi ve `object-fit: contain` kullanarak 18 modelin tamamının kırpılmadan hizalanmasını sağladım.

## Kaynakça ve Akademik Etik Beyanı
- Model isimleri, motor hacimleri, görseller ve kurumsal bilgiler önceki bireysel `YamahaWebTasarim` (C# WinForms) projesinden ve Yamaha Motor kamuya açık katalog bilgilerinden eğitim amacıyla derlenmiştir; fiyatlar temsilidir.
- Masaüstü projesinin HTML/CSS/JavaScript web mimarisine dönüştürülmesi, optimizasyon ve rubrik uyumluluğu sürecinde yapay zekâ (Gemini) desteğinden yararlanılmış; tüm kodlar kontrol edilerek projeye uyarlanmıştır.
