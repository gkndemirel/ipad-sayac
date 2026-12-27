# iPad Sayaç

Eski iPad'ler (iOS 12 / Safari 12) için tam ekran geri sayım ve kronometre. Tek bir HTML dosyası, kurulum gerektirmez.

**Adres:** https://gkndemirel.github.io/ipad-sayac/

## Kullanım

1. iPad'de Safari ile adresi açın, ardından Paylaş > **Ana Ekrana Ekle**'ye basın.
2. Süreyi ayarlayın: saat, dakika ya da saniyeye dokunup sayı klavyesiyle yazın veya +/− düğmelerini kullanın.
3. İsterseniz görünümü ve sesi değiştirin:
   - **Alarm sesi:** Bip, Zil, Dijital, Siren, Gong, Melodi ya da Sessiz. Dokununca sesi dinletir. Yanındaki **SES** ayarı (− / +) alarmın seviyesini 5 kademede ayarlar.
   - **Yazı tipi:** İnce, Normal, Kalın, Avenir, Futura, Klasik, Daktilo, Kalem, Dijital.
   - **Renk** ve **Arka plan:** rakam rengi ve sayaç ekranının zemini.
4. **BAŞLAT**'a basın.
5. Sayaç çalışırken ekrana dokunduğunuzda Duraklat, +1 dk ve Bitir düğmeleri çıkar.
6. Süre dolunca ekran kırmızı yanıp söner ve seçilen alarm sesi çalar. Ekrana dokununca alarm susar.

### Kronometre

Üstteki **Kronometre** seçeneğine dokunup **BAŞLAT**'a basın. Süre 0'dan yukarı, onda bir saniyeyle sayar.

- **Durdur / Devam:** süreyi durdurur, kaldığı yerden sürdürür.
- **Tur:** çalışırken ara süreyi listeye ekler (turun süresi ve toplam).
- **Sıfırla:** durdurulmuşken süreyi ve turları siler.
- **Çıkış:** ayar ekranına döner.

## iPad ayarları

- **Ekranın kapanmaması için:** Ayarlar > Ekran ve Parlaklık > Otomatik Kilit > Hiçbir Zaman.
- **Alarmın duyulması için:** iPad'in yan düğmesi sessizde olmamalı.
- **Uygulamada kilitli kalması için (isteğe bağlı):** Ayarlar > Genel > Erişilebilirlik > Rehberli Erişim.

## Notlar

- Süre dolunca sayaç 00:00'da durur.
- İlk açılıştan sonra internet olmadan da çalışır (dosyalar cihazda saklanır).
- Sayaç bitiş zamanını cihazda saklar. Sayfa kapanıp açılsa da kaldığı yerden devam eder.
- Uygulama açıldığında ya da arka plandan döndüğünde yeni sürüm olup olmadığına bakar; varsa ve çalışan bir sayaç ya da kronometre yoksa kendini yeniler.
  - **Geliştirirken:** Her güncellemede `index.html` içindeki `APP_VERSION` ile `version.json` birlikte artırılmalı.
- Kod, Safari 12'de olmayan JavaScript ve CSS özelliklerini bilerek kullanmaz.
