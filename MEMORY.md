# Kantoor Woordenschat · Proje hafızası

## v65 · Hazır görünümler ve canlı önizleme

Ayarlar → Tasarım stüdyosu. Geniş ekranlarda İş pratiği geniş bir kutu kullanır. Panel iki sütunlu kart listesini seçer. Sesli çalışma seçenekleri ve oynatma listesi klavyeyle kullanılabilen düğmelerdir.

- Odak, Profesyonel, Yaratıcı, Defter, Gece ve Panel. Örnek kartın anlamı çalışma kaydı oluşturmadan açılır. Gece koyu temayı açar.
- Ana sekmeler tarayıcının geri ve ileri düğmelerine bağlandı. Hareket azaltma ve görünür klavye odağı desteklenir.
- İlk profil seçiminden önceki ayarlar cihazda kv-before65 anahtarına kaydedilir. İlk seçimden önceki görünüme dön düğmesi bu kaydı kullanır. Tam sürüm geri dönüşü için ilgili birleştirme commitini geri alıp önbellek numarasını yenile. Öğrenme verisini temizleme.

[UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) ile sade ekran, görsel öncelik, boşluk ve katmanlı kart örneklerini değerlendirdik. [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) ve [denetim kuralları](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) klavye odağı, hareket ve gezinme için referanstır. Uygulama bu depolardan uzaktan kod çalıştırmaz.

[Kurulum](README.md) · [Değişiklik geçmişi](CHANGELOG.md) · [Tasarım kuralları](DESIGN.md) · [Tüm commitler](https://github.com/NLYasin/kantoor-woordenschat/commits/main/)

## v64 · Tasarım stüdyosu

- Bugün için geçişli hedef paneli ve üç simge stili. Kartlar için Odak, Defter ve Kompakt. Geniş ekranda isteğe bağlı iki sütun.
- Ayarlar → Tasarım stüdyosu üzerinden renk, hareket, yazı, köşe, gölge, boşluk ve zemin seçilir. Varsayılan Laguna, 3B, Odak ve yumuşak geçiştir.
- [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji/tree/1ffb34c752ecf5d402f04cfb4b392c77f57c54bc/assets) deposundan dokuz 3B PNG ve MIT lisansı studio-v64.css içinde. Diğer simgeler mevcut SVG setindendir. Yeni JavaScript bağımlılığı yok.
- v63 görünümüne dön düğmesi yalnız stil seçimlerini devreden çıkarır. v64 tercihleri kv_appearance64 içinde cihazda tutulur. Kart verisi ve tekrar algoritması değişmedi.

**Geri alma** · Önceki [v63 kaynakları](https://github.com/NLYasin/kantoor-woordenschat/tree/661dd945d105b2fc87183989b83a1986f4ff1488). Kod geri alınacaksa v64 değişikliklerini geri çevirip servis çalışanına yeni bir önbellek numarası ver. Kullanıcı verisini silme.

## v63 · Günlük öğrenme ve gezinme

**İhtiyaç.** Kullanıcı hangi sayfaya geçeceğini kestiremiyordu. Bugün’de iş diyaloğu baskındı. Kart tekrarı aşağıda, aktif kullanım ve gün kayıtları ek menülerde kalıyordu. Ayarlar’dan dönüş her zaman Kartlar’a gidiyordu.

**Ekran sırası.** Bugün → Kartlar → İş pratiği → Sesli → İlerleme. Bu beş sekme zorunlu çalışma sırası değildir. Önerilen ilk eylem Bugün ekranındadır.

- Günlük hedef mevcut etkinlik sayacından okunur. Kısa tur sırasıyla zamanı gelmiş kartları, yeni kartları, aktif kullanım hedeflerini değerlendirir. İlk dolu gruptan en fazla beş kart seçer. Silinen, anlamı eksik veya kontrol bekleyen kartlar atlanır. Gruplar boşsa İş pratiği, kullanılabilir durum da yoksa Kartlar önerilir. Beş kart arayüz tercihidir. Günlük yeni kart sınırını veya tekrar aralıklarını değiştirmez.
- Kartın cevabını açmadan önce hatırlamayı dene. Tur sonunda bilmediklerini yeniden deneme, İş pratiğine geçme veya Bugün’e dönme seçenekleri var. “Diğer turlar ve tekrar takvimi” eski kapsamlı seçenekleri korur.
- İş pratiği sekmesi mevcut Werktaal durumlarını taşır. Anlama turundan sonra aynı durumda yanıt vermek birincil eylemdir. Sesli tekrar söyleyiş sayacını, aktif kullanım kendi planını kullanır. Bunlar Hatırla puanını değiştirmez.
- Telefonlarda tek, geniş ekranlarda çift sütunlu kısayollar. Büyük başlık ve birincil düğme, uzun metinlerde satır kaydırma, kısa ekranlarda kaydırılabilir oturum, mobil kart düzenleyicide alt panel. Bugünkü kayıtlar ve Sonra bak açıldığında arka plan etkileşimi kapatılır, kapatınca odak geri verilir.
- Yeni kodun ana noktaları `index.html` içindeki `queue63`, `daily63`, `begin63`, `bindDialog63`, `route-design63` ve `werktaal-v57.js` sonuç ekranıdır. Önbellek `woordenschat-v64`. Supabase tabloları, kart içeriği, hatırlatıcı önbelleği ve aralıklı tekrar algoritması değişmedi.

### Kullanılan GitHub kaynakları

- [NLYasin/kantoor-woordenschat](https://github.com/NLYasin/kantoor-woordenschat) ana kod ve mevcut çalışma kuyrukları. [Arayüz değişikliği](https://github.com/NLYasin/kantoor-woordenschat/commit/462e4b16) · [Werktaal akışı](https://github.com/NLYasin/kantoor-woordenschat/commit/765dff6a) · [Önbellek](https://github.com/NLYasin/kantoor-woordenschat/commit/15efd2f1).
- [Tabler Icons](https://github.com/tabler/tabler-icons) MIT. [route](https://github.com/tabler/tabler-icons/blob/main/icons/outline/route.svg), [cards](https://github.com/tabler/tabler-icons/blob/main/icons/outline/cards.svg) ve [messages](https://github.com/tabler/tabler-icons/blob/main/icons/outline/messages.svg) çizimleri doğrudan depodan alınıp uygulamanın SVG simge kümesine eklendi. [Lisans](https://github.com/tabler/tabler-icons/blob/main/LICENSE) metni simgelerle birlikte index.html içindedir.
- [Goed Bezig](https://github.com/NLYasin/goed-bezig) günlük yönlendirme fikri için tasarım referansıydı. Kod aktarılmadı. Yeni paket, izleyici veya CDN eklenmedi.

### Kontrol ve geri alma

Kod testlerinde JavaScript sözdizimi, HTML kimlikleri, tur önceliği, beş kart sınırı, eksik/silinmiş kartların elenmesi, sekme eşlemesi, ayarlardan dönüş ve iki pencerede odak iadesi örnek verilerle kontrol edildi. Bunlar gerçek tarayıcı testi değildir. Telefon, masaüstü, klavye, ses, çevrimdışı açılış ve canlı eşitleme ayrıca doğrulanmalı.

Önceki durum [v62](https://github.com/NLYasin/kantoor-woordenschat/tree/04568e4413d3ffefaef7f107f680d716072443eb). Geri alırken yeni kullanıcı kayıtlarını ve sonraki geliştirmeleri koru. Ayarlar’dan yedek al. Gerekirse bu değişikliğin uygulama dosyalarını önceki sürümle karşılaştırıp ayrı bir düzeltme commit’i oluştur. Yeni bir önbellek anahtarı kullan ve geçmişi bu dosyada sakla.

## Önceki sürümler

v57–v62 numaraları ilgili commit’lerdeki sw.js önbellek anahtarlarından doğrulandı. Daha eski satırlar [tasarım notları](DESIGN.md) ve kaynak kodundaki sürüm açıklamalarından derlenmiş seçili dönüm noktalarıdır.

| Sürüm | Değişiklik |
|---|---|
| [v62](https://github.com/NLYasin/kantoor-woordenschat/commit/04568e44) | İşaretli kartların kısa görünümü ve liste kaydırması. |
| [v61](https://github.com/NLYasin/kantoor-woordenschat/commit/3901a9e0) | Farklı kart görünümlerinden geri alınabilir silme ve cihazdaki iş durumlarını geri yükleme. |
| [v60](https://github.com/NLYasin/kantoor-woordenschat/commit/46b8c07e) | Süre kaydı bulunan günlerden günlük ortalama. |
| [v59](https://github.com/NLYasin/kantoor-woordenschat/commit/ae749c71) | Takvimde seçili günün çalışma süresi. |
| [v58](https://github.com/NLYasin/kantoor-woordenschat/commit/4c0f0ad2) | Hatırla cevabında kayıtlı Türkçe anlam. |
| [v57](https://github.com/NLYasin/kantoor-woordenschat/commit/ae15cda0) | Werktaal iş durumları, dinleme ve yanıt verme ekranları. |
| v55 | Anlama ve aktif kullanım için ayrı hedef ve ilerleme. |
| v54 | Çöp kutusunda onaylı tekli ve toplu kalıcı silme. |
| v53 | Hatırla oturumunda ileri, geri ve atlanan kartlara dönüş. |
| v52 | Kart gövdesine dokunarak ayrıntıları açıp kapatma. |
| v51 | Örnek cümleyi tekrar programına ekleme. |
| v42 | Kantoor içeriklerine öncelik, kaynak ve tarih seçimi. |
| v41 | Akıllı günlük çalışma, dinleme listeleri ve taşınabilir yedek. |
| v39–40 | Sonra bak, oynatma hızı ve çöp kutusu işlemleri. |
| v35 | Bugün çalıştıklarım. |
| [v28](README-v28.md) | Aralıklı hatırlama, kart düzenleme ve test notları. |
