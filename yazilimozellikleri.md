# Masaüstü Stok Yazılımı – Spesifikasyon ve Tema Rehberi (Windows / 2–5 Kullanıcı)

Bu doküman, masaüstünde kullanılacak stok yazılımının mimarisini, modüllerini, veri modelini ve premium tema tasarım sistemini tanımlar.

---

## 1) Hedef ve Kapsam

**Hedef:**  
Windows üzerinde çalışan, 2–5 kullanıcının aynı anda kullanabildiği, yetkili, raporlu, Excel içe/dışa aktarımı olan stok yönetim yazılımı.

**Modüller:**
1. Ürünler Modülü  
2. Ayarlar Modülü  
3. Raporlar Modülü  
4. Kullanıcılar Modülü  
5. Yetkiler Modülü  
6. Toplu İşlemler (Excel) Modülü  
7. Sayım Modülü  

---

## 2) 2–5 Kullanıcı İçin Mimari (Windows)

### 2.1 Önerilen Mimari: “Yerel Ağ Sunucusu + İstemciler”
2–5 kullanıcı için en sağlıklı çözüm:

- **Sunucu uygulaması:** Veritabanı + API (aynı bilgisayarda çalışır)
- **İstemci uygulaması:** Arayüz (masaüstü uygulaması) — diğer PC’ler sunucuya bağlanır

**Neden?**
- Aynı anda veri girişi yapılırken çakışma ve bozulma riskini düşürür
- Yetki kontrolleri tek merkezde uygulanır
- Sayım sırasında satış gibi senaryolarda işlem sırası tutarlı kalır

> Not: SQLite dosyasını ağ paylaşım klasöründen doğrudan açtırmak önerilmez. En doğrusu, veritabanının sunucuda durması ve istemcilerin API üzerinden işlem yapmasıdır.

### 2.2 Kullanıcı Oturumu ve İzlenebilirlik
- Her işlem: `OlusturanKullaniciID` ile loglanır
- Yetkiler sadece arayüzde değil, **sunucu/API katmanında da** zorunlu kontrol edilir

---

## 3) Veri Modeli (Türkçe Alanlarla)

### 3.1 Ürünler
**Tablo:** `Urunler`
- `UrunID` (PK)
- `UrunAdi`
- `Grubu`
- `SatisDurumu` (Aktif/Pasif)
- `Fiyat`
- `Maliyet`
- `Barkod`
- `OlusturmaTarihi`
- `GuncellemeTarihi`

### 3.2 Stok Hareketleri
**Tablo:** `StokHareketleri`
- `HareketID` (PK)
- `UrunID` (FK)
- `HareketTuru` (Giris / Cikis / Zayi / SayimDuzeltme)
- `Miktar` (pozitif sayı; hareket türü etkiyi belirler)
- `BirimFiyat` (satışta fiyat, girişte maliyet vb.)
- `Aciklama`
- `BelgeNo` (opsiyonel)
- `OlusturanKullaniciID`
- `OlusturmaTarihi`

### 3.3 Sayım
**Tablo:** `Sayimlar`
- `SayimID` (PK)
- `SayimAdi`
- `Durum` (Taslak / Devam / Kapatildi)
- `BaslangicTarihi`
- `BitisTarihi`
- `KilitliMi` (Evet/Hayır)
- `Not`

**Tablo:** `SayimKalemleri`
- `SayimKalemID` (PK)
- `SayimID` (FK)
- `UrunID` (FK)
- `SistemStok` (sayım başlangıcında baz stok)
- `SayilanMiktar`
- `ZayiMiktar`
- `Fark`
- `UygulandiMi` (Evet/Hayır)

### 3.4 Kullanıcılar ve Yetkiler
**Tablo:** `Kullanicilar`
- `KullaniciID` (PK)
- `KullaniciAdi`
- `SifreHash`
- `RolID`
- `AktifMi`

**Tablo:** `Roller`
- `RolID` (PK)
- `RolAdi` (Admin / MagazaSorumlusu / Personel)

**Tablo:** `Yetkiler`
- `YetkiID` (PK)
- `Modul` (Urunler, Raporlar, Sayim, vb.)
- `Islem` (Goruntule, Ekle, Guncelle, Sil, ExcelIceriAl, ExcelDisariAl, SayimKapat, vb.)

**Tablo:** `RolYetkileri`
- `RolID` (FK)
- `YetkiID` (FK)

### 3.5 Ayarlar
**Tablo:** `Ayarlar`
- `Anahtar`
- `Deger`

Örnek anahtarlar:
- `ProgramLogosu`
- `Slogan`
- `Footer`
- `StokDisiSatis` (Evet/Hayır)
- `UrunBirimleri` (JSON olarak saklanabilir)

---

## 4) Modül Detayları

## 4.1 Ürünler Modülü

### 4.1.1 Ürün Liste Ekranı
Sütunlar:
- UrunID
- Urun Adı
- Grubu
- Satış Durumu (Aktif/Pasif)
- Fiyat
- Maliyet
- Barkod

İşlemler:
- Ürün Ekle
- Ürün Güncelle
- Ürün Sil
- Arama: Barkod / Ürün Adı
- Filtre: Grup, Satış Durumu

### 4.1.2 Ürün Kartı (Detay)
Sekmeler:

1) **Gösterge Paneli**
- Toplam Giriş
- Toplam Çıkış
- Mevcut Stok (hareketlerden hesap)
- Toplam Satış Tutarı
- Tahmini Kâr (satış - maliyet yaklaşımı)

2) **Detay Bilgiler**
- Oluşturma Tarihi
- Güncelleme Tarihi
- Son Hareket Tarihi
- Satış Durumu

3) **Ürüne Özel Sayım Raporu**
- Ürün hangi sayımlarda yer aldı
- Sayılan, zayi, fark

4) **Ürüne Özel Hareketler Raporu**
- Tarih aralığı filtreli hareket listesi
- Excel’e aktarım

---

## 4.2 Ayarlar Modülü
- Program Logosu
- Slogan
- Footer bilgisi

Tanımlamalar:
- Ürün Birimleri (ekle/sil)
- Stok Dışı Satış (Evet/Hayır)

Kural:
- Stok dışı satış “Hayır” ise, çıkış/satışta stok yetersizse işlem engellenir.

---

## 4.3 Raporlar Modülü
- Gün Bazında Satış Raporu
- Zayi Raporu

Özellikler:
- Tarih aralığı filtreleri
- Excel çıktısı (XLSX)

---

## 4.4 Kullanıcılar Modülü
- Kullanıcı Ekle / Sil / Güncelle
- Rol atama (Admin / Mağaza Sorumlusu / Personel)
- Aktif/Pasif

---

## 4.5 Yetkiler Modülü
- Her modülün işlemleri yetkiye tabi
- Yetkiler kullanıcılara roller üzerinden atanır
- 3 rol:
  1) Admin
  2) Mağaza Sorumlusu
  3) Personel

Örnek yetki yaklaşımı:
- Admin: her şey
- Mağaza Sorumlusu: ürün, sayım, rapor, excel işlemleri
- Personel: görüntüleme + sınırlı hareket/sayım girişleri

---

## 4.6 Toplu İşlemler (Excel) Modülü

### 4.6.1 Ürünleri Toplu İçe Aktarma
- “Taslak Excel İndir”
- “Excel Seç ve İçe Aktar”
- Önizleme (eklenecek/güncellenecek/hatalı satır)

Taslak kolonları:
- UrunAdi
- Grubu
- SatisDurumu (Aktif/Pasif)
- Fiyat
- Maliyet
- Barkod

Kurallar:
- Barkod benzersiz: aynı barkod gelirse güncelle
- Barkod yoksa yeni kayıt (kurala bağlanabilir)

### 4.6.2 Hareketleri Toplu İçe Aktarma
- “Taslak Excel İndir”
- “Excel Seç ve İçe Aktar”
- Önizleme + doğrulama

Taslak kolonları:
- Tarih
- Barkod (veya UrunID)
- HareketTuru (Giris/Cikis/Zayi)
- Miktar
- BirimFiyat
- Aciklama
- BelgeNo

Kurallar:
- Ürün bulunamazsa satır hata
- Negatif miktar kabul edilmez
- Stok dışı satış kapalıysa çıkışta stok kontrol edilir

---

## 4.7 Sayım Modülü (Sayım Sırasında Satış Çözümü)

### 4.7.1 İstenenler
- Sayım için Excel çıktısı üretilecek
- Sayım formunda “Sayım” ve “Zayi” sütunları olacak
- Sayımlar satış esnasında yapılabilecek (çözüm aşağıda)

### 4.7.2 “Sayım Sırasında Satış” Sağlam Çözüm
Sayım başlarken baz stok alınır; sayım sürerken satış/giriş/zayi normal şekilde devam eder; sayım kapanırken fark, sayım düzeltme hareketiyle kapatılır.

Adımlar:

1) Sayım başlatılırken her ürün için:
- `SistemStok` = o ana kadarki hareketlerden hesaplanan stok (baz)

2) Sayım devam ederken:
- Satışlar/girişler/zayiler `StokHareketleri`ne normal şekilde yazılır

3) Sayım kapatılırken:
- Sayım aralığındaki hareketler dikkate alınarak “Beklenen stok” hesaplanır:

**BeklenenStok = SistemStok + (Sayım süresindeki girişler) - (Sayım süresindeki çıkışlar) - (Sayım süresindeki zayiler)**

4) Kullanıcının fiili sayımı:
- **GercekStok = SayilanMiktar - ZayiMiktar**

5) Fark:
- **Fark = GercekStok - BeklenenStok**

6) Sistem otomatik olarak **SayimDuzeltme** hareketi oluşturur:
- Fark pozitifse: stok giriş etkisi
- Fark negatifse: stok çıkış etkisi

Bu yöntemle:
- Sayım sürerken satış yapılabilir
- Sonuçlar sistemsel olarak tutarlı kalır
- İzlenebilirlik korunur

### 4.7.3 Sayım Excel Çıktısı (Şablon)
- Barkod
- UrunAdi
- Grubu
- SistemStok (baz)
- SayilanMiktar
- ZayiMiktar
- Aciklama (opsiyonel)

Akış:
- “Sayım Excel’i Oluştur”
- Excel doldurulur
- “Excel’den Sayım İçe Aktar”
- Önizleme/hata listesi
- “Sayımı Kapat” → farkları uygula (SayımDuzeltme hareketleri)

---

## 5) Premium Tema Tasarım Sistemi (Ekli Görsele Uyumlu)

### 5.1 Renk Paleti (Öneri)
- Vurgu Sarısı (Primary): `#F6D64A`
- Primary Hover: `#EFCB2E`
- Koyu Metin: `#111827`
- İkincil Metin: `#6B7280`
- Arkaplan: `#EEF2F6`
- Panel/Kart: `#F7F8FA`
- Beyaz: `#FFFFFF`
- Border/Çizgi: `#E5E7EB`
- Başarı: `#22C55E`
- Uyarı: `#F59E0B`
- Hata: `#EF4444`
- Bilgi: `#3B82F6`

### 5.2 Tipografi
- Font: Inter veya Segoe UI
- Başlık: 22–28px (kalın)
- Kart başlığı: 16–18px
- Metin: 13–14px
- Tablo: 12–13px

### 5.3 Radius ve Gölge
- Kart radius: 18–22px
- Buton radius: 14–16px
- Gölge: yumuşak, geniş blur (premium görünüm)

### 5.4 Bileşen Kuralları
- Primary buton: sarı zemin + koyu metin
- Secondary: açık zemin + ince çizgi
- Tabloda satır hover: hafif koyulaşma
- Aktif menü: sarı vurgu + yumuşak highlight

### 5.5 Tema Değişkenleri (CSS)
```css
:root{
  --renk-arka: #EEF2F6;
  --renk-panel: #F7F8FA;
  --renk-beyaz: #FFFFFF;
  --renk-metin: #111827;
  --renk-metin-2: #6B7280;
  --renk-cizgi: #E5E7EB;

  --renk-primary: #F6D64A;
  --renk-primary-hover: #EFCB2E;

  --radius-kart: 20px;
  --radius-buton: 14px;

  --golge-kart: 0 18px 50px rgba(17,24,39,0.10);
  --golge-hafif: 0 10px 30px rgba(17,24,39,0.08);
}