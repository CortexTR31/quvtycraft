# QuvtyCraft sitesi

Paper eklenti satış sitesi. Statik HTML — Cloudflare Pages veya Netlify’e at, domain bağla.

Yerelde: `start.bat` → http://127.0.0.1:5173

Canlı (GitHub Pages): https://cortextr31.github.io/quvtycraft/

`quvtycraft.com` şu an LeaderOS. Apex’i ezme. Eklenti vitrini için Cloudflare’de `store.quvtycraft.com` CNAME → `cortextr31.github.io`, sonra bu repoya `CNAME` dosyası (`store.quvtycraft.com`) ekle.

## Domain

1. **İsim:** `quvtycraft.com` (marka). Alternatif: `quvty.dev`, `quvty.store`. Cloudflare Registrar veya Natro.
2. **Yayın (ücretsiz):** [Cloudflare Pages](https://pages.cloudflare.com) → bu klasörü yükle veya Git bağla. Build komutu boş, çıktı klasörü `/`.
3. **Custom domain:** Pages → Custom domains → `quvtycraft.com` ve `www`. DNS Cloudflare’deyse CNAME otomatik; değilse registrar’da Pages’in verdiği CNAME.
4. **SSL:** Cloudflare otomatik (HTTPS).
5. **E-posta:** `destek@quvtycraft.com` için Cloudflare Email Routing (ücretsiz, Gmail’e yönlendir).

Domain adı değişirse: `CNAME`, `sitemap.xml`, `robots.txt`, HTML içindeki `quvtycraft.com` canonical’ları ve `assets/config.js` → `domain`.

## Satışa açınca

`assets/config.js`:

- `polymart` veya `builtbybit` — mağaza URL
- `discord` — davet
- `email` — destek adresi
- `prices` — USD fiyatlar

## Sayfalar

Ana, katalog, 4 eklenti, fiyat, belgeler, destek, hakkında, kullanım / iade / gizlilik. TR/EN (sağ üst).
