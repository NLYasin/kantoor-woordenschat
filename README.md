# Kantoor Woordenschat

Sosyal danışmanlık ofisinde kullanılan Hollandaca kelime ve kalıpları kartlarla çalışmak için bir PWA. Hatırla bölümünde kullanıcı cevabı kendisi üretir, sesli tekrarda söyleyiş çalışır. Werktaal bölümünde işyeri konuşmalarını dinler ve yanıt verme alıştırması yapar.

## v67 · Ortak çalışma

Bugün ekranında dört yol: Hatırla, Aktif kullanım, Dinle ve söyle, İş pratiği. Her yol aynı günlük etkinlik ve süre hedeflerine katkı sağlar. Dinleme oynatıcısında gerçekten tamamlanan her farklı kart günlük toplamda bir kez sayılır; aynı kartı dinleyip elle sesli tekrar işaretlemek ikinci otomatik dinleme puanı oluşturmaz. Sesli tekrar kayıtları korunur, dinleme aralıklı tekrar takvimini değiştirmez. Süre çalışma ekranı açıkken veya oynatıcı arka planda çalarken ölçülür; ayarlar, genel ilerleme ve ana ekran sayılmaz. Eski kayıtlar korunur; geçmişte kaydedilmemiş dinleme ve süreler yeniden oluşturulmaz.

Otomatik kontrol: `node check-unified-work.cjs`. Mobil cihazda ayrıca 40 farklı kart dinle, aynı kartı yeniden dinle, birkaçını elle sesli tekrar olarak işaretle, diğer çalışma türlerinden ek etkinlik yap, Bugün ve İlerleme ekranlarını karşılaştır. Çalışma ekranları arasındaki geçişte ve arka planda dinlemede süreyi, PWA güncellemesini ve tasarım stüdyosundaki tüm biçimleri kontrol et.

## v66 · Bugün ekranı denemesi

İlk beş kart etkinliğine kadar zamanı gelen kartlar öncelikli. Ardından varsa aktif kullanım ve iş pratiği önerilir. Bu öneriler diğer turları kilitlemez. Günlük toplam mevcut kart etkinliklerini, değerlendirilen aktif kullanım denemelerini ve tamamlanan iş pratiği adımlarını içerir. Bu sayı başarı puanı değildir. Eski kayıtlar yeniden yazılmaz.

Deneme verisiyle kontrol

1. Beşten fazla zamanı gelen kart ve bir aktif kullanım hedefi hazırla. Bugün üzerinden beş kart çalış. Bir yanıtı ikinci kez açınca sayaç artmamalı. Yenilemeden sonra sonuç korunmalı.
2. Aktif kullanımda bir ifadeyi değerlendir. Bugün ekranında aktif kullanım sayısı bir artmalı. İş pratiğine girip yanıt vermeden dönünce toplam değişmemeli. Bir adım tamamlanınca toplam bir artmalı.
3. Bugün ve İlerleme toplamlarını karşılaştır. Tasarım stüdyosunda örnek anlamı açıp kapatmak toplamı değiştirmemeli.
4. Mobil ve geniş ekranda kart listesini kaydır, İş pratiğine geç ve tarayıcıdan geri dön. Liste konumu korunmalı. Tab ve Enter ile kısayolları dene.

## v64 · Tasarım stüdyosu

Ayarlar’da kart biçimi ve görsel tercihler değiştirilebilir. `studio-v64.css` çevrimdışı simgeleri ve Microsoft MIT lisansını içerir.

## v63 · Gezinme

**Bugün** ekranı en fazla beş kartlık bir tur veya iş pratiği önerir. Tam liste ve zamanlayıcı için “Diğer turlar ve tekrar takvimi”ni aç. **Kartlar** arama ve düzenleme, **İş pratiği** bir durumu dinleme ve yanıtlama, **Sesli** telaffuz, **İlerleme** ölçümler içindir. [Sürüm hafızası ve kaynaklar](MEMORY.md).

## Uygulamayı çalıştırma ve yayımlama

Derleme adımı yoktur. Depo kökünü statik dosya olarak sun. Yerel deneme için Python kuruluysa kökte `python -m http.server 8000` çalıştır ve `http://localhost:8000/` adresini aç. Yayında HTTPS kullan. Aşağıdaki dosyaları dizin yapısını koruyarak birlikte yayımla.

| Dosya | Görevi |
|---|---|
| [index.html](index.html) | Ana ekranlar, kartlar, ilerleme kayıtları ve Supabase bağlantısı |
| [werktaal-v57.css](werktaal-v57.css) | İşyeri alıştırmalarının görünümü |
| [werktaal-inhoud-v56.js](werktaal-inhoud-v56.js) ve [werktaal-redactie-v56.js](werktaal-redactie-v56.js) | Alıştırma içeriği ve içerik düzenlemeleri |
| [werktaal-v57.js](werktaal-v57.js) ve [werktaal-kantoor-v57.js](werktaal-kantoor-v57.js) | Alıştırma akışı ve ana uygulamayla bağlantısı |
| [manifest.json](manifest.json), [sw.js](sw.js) ve kökteki ikonlar | Ana ekrana kurulum ve çevrimdışı açılış |

Werktaal dosyalarının yükleme sırasını `index.html` belirler. Bu CSS/JS dosyası `sw.js` içindeki `ASSETS` listesinde de bulunur. Dosya değiştirirken iki listeyi birlikte kontrol et. Uygulama önbelleğinin anahtarı `woordenschat-v66-backup-label`, hatırlatma ayarlarının önbelleği `kv-reminder` olarak tanımlıdır.

## Kayıtlar ve güncelleme kontrolü

Tam yedekte `version` (yedek veri biçimi, 57) ile `appVersion` (uygulama sürümü, ör. 66) ayrıdır. Dosya adı ikisini de belirtir; ör. `kantoor-woordenschat-v66-format57-TAM-yedek-…json`. Eski v57 yedekleri geri yüklenebilir. Düzeltme dosyaları Ayarlar → Düzeltme Dosyası Yükle ile uygulanır, yeni kart eklenmez.

Kartlar, ilerleme ve uygulama durumu için Supabase'de `cards`, `progress` ve `app_state` kullanılır. Güncellemeden önce Ayarlar'dan yedek al. Çevrimdışıyken bekleyen kayıtların eşitlenmesi için bağlantı geri geldiğinde uygulamayı aç.

1. Çevrimiçiyken bir Werktaal alıştırması aç. Service worker kurulduktan sonra uygulamayı çevrimdışı yeniden açıp alıştırma içeriğini kontrol et.
2. Türkçe anlamı kayıtlı bir kartta Hatırla cevabını aç. Hollandaca ifade ile Türkçe anlamın birlikte göründüğünü doğrula.
3. Takvimde süre kaydı olan bir günü aç. Günlük ortalamanın yalnızca pozitif süre kaydı bulunan günler üzerinden hesaplandığını kontrol et.

[Tasarım kuralları](DESIGN.md) · [Son değişiklikler](CHANGELOG.md) · [v28 geçiş ve test notları](README-v28.md)
