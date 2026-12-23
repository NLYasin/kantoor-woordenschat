# Kantoor Woordenschat değişiklik geçmişi

## v65 · Hazır görünümler ve canlı önizleme

Ayarlar → Tasarım stüdyosu. Geniş ekranlarda İş pratiği geniş bir kutu kullanır. Panel iki sütunlu kart listesini seçer. Sesli çalışma seçenekleri ve oynatma listesi klavyeyle kullanılabilen düğmelerdir.

- Odak, Profesyonel, Yaratıcı, Defter, Gece ve Panel. Örnek kartın anlamı çalışma kaydı oluşturmadan açılır. Gece koyu temayı açar.
- Ana sekmeler tarayıcının geri ve ileri düğmelerine bağlandı. Hareket azaltma ve görünür klavye odağı desteklenir.
- İlk profil seçiminden önceki ayarlar cihazda kv-before65 anahtarına kaydedilir. İlk seçimden önceki görünüme dön düğmesi bu kaydı kullanır. Tam sürüm geri dönüşü için ilgili birleştirme commitini geri alıp önbellek numarasını yenile. Öğrenme verisini temizleme.

## v64 · Tasarım stüdyosu

- Bugün için geçişli hedef paneli ve üç simge stili. Kartlar için Odak, Defter ve Kompakt. Geniş ekranda isteğe bağlı iki sütun.
- Ayarlar → Tasarım stüdyosu üzerinden renk, hareket, yazı, köşe, gölge, boşluk ve zemin seçilir. Varsayılan Laguna, 3B, Odak ve yumuşak geçiştir.
- [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji/tree/1ffb34c752ecf5d402f04cfb4b392c77f57c54bc/assets) deposundan dokuz 3B PNG ve MIT lisansı studio-v64.css içinde. Diğer simgeler mevcut SVG setindendir. Yeni JavaScript bağımlılığı yok.
- v63 görünümüne dön düğmesi yalnız stil seçimlerini devreden çıkarır. v64 tercihleri kv_appearance64 içinde cihazda tutulur. Kart verisi ve tekrar algoritması değişmedi.

## v63 · Günlük öğrenme akışı

- Bugün için kısa tur önerisi, ayrı İş pratiği sekmesi, oturum sonunda sonraki adım, Ayarlar’dan doğru ekrana dönüş, erişilebilir pencere denetimleri.
- [Sürüm hafızası, kaynaklar ve geri dönüş](MEMORY.md)

## Önceki sürümler

- [v62](https://github.com/NLYasin/kantoor-woordenschat/commit/04568e44) — İşaretli kartlar sıkıştırıldı, liste kaydırması düzeltildi.
- [v61](https://github.com/NLYasin/kantoor-woordenschat/commit/3901a9e0) — Kart silme ve iş durumlarını geri alma seçenekleri eklendi.

- Günlük çalışma ortalaması, süre kaydı olan gün sayısıyla birlikte gösteriliyor. [46b8c07e](https://github.com/NLYasin/kantoor-woordenschat/commit/46b8c07e)
- Takvimde seçilen günün kayıtlı çalışma süresi gösteriliyor. [ae749c71](https://github.com/NLYasin/kantoor-woordenschat/commit/ae749c71)
- Hatırla kartının cevabı açıldığında kayıtlı Türkçe anlam da gösteriliyor. [4c0f0ad2](https://github.com/NLYasin/kantoor-woordenschat/commit/4c0f0ad2)

[Güncel Werktaal dosyaları ve çevrimdışı kurulum](README.md) · [v28 sürüm notları](README-v28.md) · [Tam commit geçmişi](https://github.com/NLYasin/kantoor-woordenschat/commits/main/)
