# 📚 KitapRafı · Kişisel Kitap Takip Uygulaması

KitapRafı; okuduğun, okumakta olduğun ve okumak istediğin kitapları tek bir yerden takip etmeni sağlayan bir web uygulamasıdır. **React + TypeScript** ile geliştirildi, **Tailwind CSS** ile tasarlandı ve veriler tarayıcının **LocalStorage** alanında saklanır.

Bu proje, **Software Persona Mesleki Gelişim Programı · Web Geliştirme; JavaScript** eğitiminin proje yönergesine göre hazırlanmıştır.

👤 **Geliştiren:** Fatih Öztürk

🔗 **Canlı demo:** https://chipper-kitsune-c05ba3.netlify.app

![KitapRafı ana sayfa](docs/screenshots/01-kitaplarim-listeleme.png)

---

## ✨ Özellikler

| İşlem | Nerede? | Açıklama |
| --- | --- | --- |
| ➕ **Ekle** (Create) | "Kitap Ekle" sayfası | Kitap adı, yazar, tür, sayfa sayısı, okuma durumu, puan, kapak rengi ve not girilerek yeni kitap eklenir. Form doğrulaması vardır. |
| 📋 **Listele** (Read) | "Kitaplarım" sayfası | Kitaplar kart olarak listelenir. Arama, durum/tür filtresi ve 6 farklı sıralama seçeneği bulunur. |
| ✏️ **Güncelle** (Update) | Kart üzerindeki "Düzenle" | Form mevcut bilgilerle açılır, değişiklikler kaydedilir. |
| 🗑️ **Sil** (Delete) | Kart üzerindeki "Sil" | Onay penceresinden sonra kitap silinir. |

Ek olarak:

- 📊 İstatistik kartları: toplam kitap, okunan, okunmakta olan kitap ve okunan sayfa sayısı
- 📈 Her kitap için okuma ilerleme çubuğu (%)
- ⭐ 5 yıldızlı puanlama
- 🔔 Ekleme, güncelleme ve silme sonrası bildirimler (toast)
- 💾 LocalStorage ile kalıcı veri (sayfa yenilense de kaybolmaz)
- 📱 Mobil uyumlu (responsive) tasarım
- ♿ Erişilebilirlik: klavye ile kullanım, ekran okuyucu etiketleri, Escape ile pencere kapatma
- 🧪 37 otomatik test (Vitest + React Testing Library)

## 🛠️ Kullanılan Teknolojiler

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) (geliştirme ortamı ve derleme)
- [Tailwind CSS 4](https://tailwindcss.com) (tasarım)
- [React Router](https://reactrouter.com) (sayfalar arası geçiş)
- [Lucide](https://lucide.dev) (ikonlar)
- [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com) (testler)
- [Netlify](https://www.netlify.com) (canlı yayın)

## 📁 Klasör Yapısı

```
kitap-rafi/
├── public/                  # Statik dosyalar (favicon, Netlify _redirects)
├── docs/screenshots/        # Proje ekran görüntüleri
├── src/
│   ├── components/          # Yeniden kullanılabilir bileşenler
│   │   ├── books/           # BookCard, BookForm, FilterBar, StatsCards
│   │   ├── layout/          # Navbar, Footer, Layout, PageHeader
│   │   └── ui/              # ConfirmDialog, RatingStars, ProgressBar, Toast...
│   ├── pages/               # HomePage, AddBookPage, EditBookPage, AboutPage, NotFoundPage
│   ├── interfaces/          # TypeScript arayüzleri (Book, Filters, Toast, BooksState)
│   ├── context/             # BooksProvider (useReducer), ToastProvider
│   ├── hooks/               # useBooks, useToast
│   ├── services/            # bookStorage (LocalStorage okuma/yazma)
│   ├── utils/               # Doğrulama, filtreleme/sıralama, sabitler
│   ├── data/                # İlk açılışta gösterilen örnek kitaplar
│   ├── App.tsx              # Sayfa (route) tanımları
│   └── main.tsx             # Uygulamanın giriş noktası
├── netlify.toml             # Netlify derleme ayarları
└── package.json
```

## 🚀 Kurulum ve Çalıştırma

Gereksinim: [Node.js](https://nodejs.org) 22.12 veya üzeri (LTS sürümü önerilir).

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Geliştirme sunucusunu başlat (http://localhost:5173)
npm run dev

# 3. Testleri çalıştır
npm test

# 4. Yayın için derle (çıktı: dist/ klasörü)
npm run build
```

## 🌐 Netlify ile Yayına Alma

Proje Netlify'a hazırdır; derleme ayarları `netlify.toml` dosyasında tanımlıdır.

1. [app.netlify.com](https://app.netlify.com) adresinde **Add new project → Import a Git repository → GitHub** adımlarını izle.
2. Bu repoyu seç. Derleme ayarları otomatik gelir (`npm run build`, yayın klasörü `dist`).
3. **Publish** butonuna bas, ardından projeyi **Make public** ile herkese açık yap.

## 🖼️ Ekran Görüntüleri

| Kitap ekleme | Form doğrulama |
| --- | --- |
| ![Kitap ekleme](docs/screenshots/02-kitap-ekle-formu.png) | ![Form doğrulama](docs/screenshots/04-form-dogrulama.png) |

| Kitap düzenleme | Silme onayı |
| --- | --- |
| ![Kitap düzenleme](docs/screenshots/05-kitap-duzenle.png) | ![Silme onayı](docs/screenshots/07-silme-onayi.png) |

| Filtreleme | Mobil görünüm |
| --- | --- |
| ![Filtreleme](docs/screenshots/09-filtreleme.png) | ![Mobil görünüm](docs/screenshots/12-mobil-gorunum.png) |

---

Software Persona · Web Geliştirme; JavaScript Eğitimi Projesi · 2026
