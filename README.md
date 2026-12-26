# fikkis

fikkis, Çayan Kuzu'nun kişisel sitesidir: oyunlar, uygulamalar, bilim çalışmaları ve tasarım işleri.

## Yapı

Site **tek sayfadır**. Basılan her şey olduğu yerde açılır, aynı yere basınca kapanır; CV, oyun ve mağaza gibi dış adresler yeni sekmede açılır.

| Sıra | Bölüm | Adres |
| --- | --- | --- |
| 1 | Açılış: kara delik ve tek cümle | `/` |
| 2 | CV kartı (başa tutturulmuş, CV sitesine götürür) | `/#cv` |
| 3 | Seçilmiş altı iş | `/#projeler` |
| 4 | Kategoriler: Oyunlar, Uygulamalar, Bilim, Tasarım | `/#oyunlar`, `/#oyunlar/pc` … |
| 5 | İletişim: Profesyonel, Oyunlar, Video ve topluluk | `/#iletisim` |

Dokümanlar (`/dokuman/<slug>`) yeni sekmede açılır.

- **Her işin tek bir yeri vardır:** bir kategori ve onun içinde bir alt kategori. Oyunlar ve uygulamalar nerede açıldığına göre (PC, mobil, web), bilim ve tasarım işin türüne göre ayrılır.
- **Seçilmiş işler ayrı bir kategori değildir.** Sayfanın başında gösterilen altı iş, kendi alt kategorisinde de durur.
- **Bir işin ayrıntısı** kartının hemen altında açılır; aynı anda tek iş açıktır. Her işin paylaşılabilir bir adresi vardır (`/#proje-<id>`); geri tuşu, `Esc` ya da karta yeniden basmak ayrıntıyı kapatır.
- **CV ayrı bir sitedir** ([cayankuzucv.vercel.app](https://cayankuzucv.vercel.app/)); burada yalnızca kartı durur ve bütün CV düğmeleri oraya gider. Yerelde başka bir adres denemek için `.env.development.local` içine `NEXT_PUBLIC_CV_URL` yaz.
- **Açılıştaki kara delik** ekran kartında canlı hesaplanır (Schwarzschild uzayında ışın izleme) ve bakış açısı fareyi izler. WebGL yoksa yerinde bir ışıma kalır; azaltılmış hareket tercihinde durağan çizilir.
- **Ölçüler ekranla büyür:** boyutlar `rem` ile yazılır, kök yazı boyutu genişliğe göre 16–28 piksel arasında değişir. Yeni stil eklerken `px` yerine `rem` kullan.
- **Arama** `/` ya da `Ctrl/⌘ K` ile açılır. Kategorileri, alt kategorileri ve işleri bulur, sayfadaki yerini açar; büyük/küçük harf ve Türkçe karakter farkı gözetmez ("kepce" → "Kepçe").
- **Masaüstü deneyimleri** dar ekranlı ya da dokunmatik cihazlarda engellenmez; bağlantıyı kopyalama ve "yine de aç" seçenekleri sunulur.
- **Mağaza bağlantıları:** henüz yayımlanmamış sürümler `upcomingStores: ["Google Play"]` ile işaretlenir ve tıklanamaz "Yakında" olarak görünür.
- Site koyu temalıdır. Azaltılmış hareket tercihi, klavye erişimi ve ekran okuyucu etiketleri desteklenir.

## Dosyalar

- `src/app/projects.ts`: işlerin Türkçe verisi
- `src/app/_lib/projects-en.ts`: aynı verinin İngilizcesi
- `src/app/_lib/taxonomy.ts`: kategoriler, alt kategoriler, sıralama ve seçilmiş işler (`featuredIds`)
- `src/app/_lib/cv.ts`: CV sitesinin adresleri
- `src/app/_lib/page-state.ts`: neyin açık olduğu ve adres çubuğu
- `src/app/_lib/project-kinds.ts`: kartta başlığın altındaki tek satır
- `src/app/_components/BlackHole.tsx`: açılıştaki kara delik
- `src/app/_lib/i18n.tsx`: arayüz metinleri (TR/EN)

## Yeni iş eklemek

1. `src/app/projects.ts` içindeki diziye bir nesne ekle. İlk görsel kart kapağıdır; her görselin bir açıklaması (`caption`) olmalıdır.

   ```ts
   {
     id: "yeni-proje",
     category: "web", // web | mobile | game | science | design
     title: "Yeni Proje",
     hook: "Ayrıntının başındaki tek cümle.",
     description: "“Proje hakkında” altındaki özet.",
     platform: "Responsive web",
     status: "Canlı",
     role: "Ürün tasarımı · Frontend",
     tools: ["Next.js", "TypeScript"],
     highlights: ["Birinci öne çıkan", "İkinci öne çıkan"],
     href: "https://…",
     images: [{ src: "/project-previews/yeni-proje.png", caption: "Ana ekran" }],
     video: "/project-previews/videos/yeni-proje.mp4", // isteğe bağlı
     tone: "blue",
   }
   ```

2. İngilizcesini `projects-en.ts` dosyasına ekle.
3. `taxonomy.ts` içinde `id` değerini **tek bir** alt kategorinin `projects` listesine, durması gereken sıraya yaz. Yazmazsan iş kaybolmaz; yeri verisinden tahmin edilir ve alt kategorinin sonuna eklenir.
4. `project-kinds.ts` dosyasına kısa bir "bu ne?" satırı ekle.
5. Seçilmiş işlerde de görünsün istiyorsan `featuredIds` listesine ekle; liste altı iş olarak düşünülmüştür.

## Yerel geliştirme

```bash
npm install
npm run dev
```

## Kontroller

```bash
npm run lint
npm run build
npm audit --omit=dev
```
