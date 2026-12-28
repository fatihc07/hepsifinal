# Sürüm Notları

Bu dosya, bu çalışma setinde yapılan tüm yenilikleri ve değişiklikleri içerir.

## Yenilikler

- **Koyu ve Açık Tema Modu:** Üst menüye tema değiştirme butonu (`#themeToggleBtn`) eklendi. Kullanıcı tercihi `localStorage` üzerinde saklanır; kayıtlı tercih yoksa sistem teması (`prefers-color-scheme`) otomatik uygulanır. Bootstrap 5.3 `data-bs-theme` desteği ile tüm kartlar, menü ve metinler koyu/açık moda uyumlu hale getirildi.
- **Branch & PR İş Akışı Scripti (`branch.sh`):** Değişikliklerin doğrudan `main` yerine özellik branch'lerine gönderilmesi ve GitHub üzerinde Pull Request açılarak admin onayıyla `main`'e dahil edilmesi için [branch.sh](file:///Users/fc07/Desktop/hepsifinal/branch.sh) scripti eklendi.
- **Açılış Ekranı (Splash Screen):** Sayfa ilk açıldığında 2 saniye boyunca **HepsiFinal** logosunu gösteren, açık/koyu tema uyumlu ve yumuşak geçişli açılış ekranı eklendi.
