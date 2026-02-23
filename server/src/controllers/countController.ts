import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthRequest } from '../middleware/authMiddleware';

// Sayım Başlat
export const baslatSayim = async (req: AuthRequest, res: Response) => {
    try {
        const { SayimAdi, Not } = req.body;

        // Tüm ürünlerin güncel baz stok(SistemStok) bilgisini hesapla
        const urunler = await prisma.urunler.findMany({
            where: { SatisDurumu: true }
        });

        const sayim = await prisma.sayimlar.create({
            data: { SayimAdi, Not, Durum: 'Devam' }
        });

        for (const urun of urunler) {
            const hareketler = await prisma.stokHareketleri.findMany({ where: { UrunID: urun.UrunID } });
            let bazStok = 0;
            hareketler.forEach((h: any) => {
                if (h.HareketTuru === 'Giris' || (h.HareketTuru === 'SayimDuzeltme' && h.Miktar > 0)) {
                    bazStok += h.Miktar;
                } else if (h.HareketTuru === 'Cikis' || h.HareketTuru === 'Zayi' || (h.HareketTuru === 'SayimDuzeltme' && h.Miktar < 0)) {
                    bazStok -= Math.abs(h.Miktar);
                }
            });

            await prisma.sayimKalemleri.create({
                data: {
                    SayimID: sayim.SayimID,
                    UrunID: urun.UrunID,
                    SistemStok: bazStok,
                    SayilanMiktar: 0,
                    ZayiMiktar: 0,
                    Fark: 0
                }
            });
        }

        res.status(201).json(sayim);
    } catch (error) {
        res.status(500).json({ error: 'Sayım başlatılamadı' });
    }
};

// Sayım Kapat ve Farkları Uygula
export const kapatSayim = async (req: AuthRequest, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        const sayim = await prisma.sayimlar.findUnique({
            where: { SayimID: id },
            include: { SayimKalemleri: true }
        });

        if (!sayim || sayim.Durum === 'Kapatildi') {
            res.status(400).json({ error: 'Sayım bulunamadı veya zaten kapatılmış' });
            return;
        }

        // Her kalem için beklenen stok hesapla ve fark hareketleri at
        for (const kalem of sayim.SayimKalemleri) {
            // Sayım başlangıcından sonraki hareketleri bul
            const aradakiHareketler = await prisma.stokHareketleri.findMany({
                where: {
                    UrunID: kalem.UrunID,
                    OlusturmaTarihi: { gte: sayim.BaslangicTarihi }
                }
            });

            let netHareketIzleri = 0;
            aradakiHareketler.forEach((h: any) => {
                if (h.HareketTuru === 'Giris') netHareketIzleri += h.Miktar;
                else if (h.HareketTuru === 'Cikis' || h.HareketTuru === 'Zayi') netHareketIzleri -= Math.abs(h.Miktar);
            });

            const beklenenStok = kalem.SistemStok + netHareketIzleri;
            const gercekStok = kalem.SayilanMiktar - kalem.ZayiMiktar;
            const fark = gercekStok - beklenenStok;

            // Kalemi Güncelle
            await prisma.sayimKalemleri.update({
                where: { SayimKalemID: kalem.SayimKalemID },
                data: { Fark: fark, UygulandiMi: true }
            });

            // Fark var ise sistemde hareket oluştur
            if (fark !== 0) {
                await prisma.stokHareketleri.create({
                    data: {
                        UrunID: kalem.UrunID,
                        HareketTuru: 'SayimDuzeltme',
                        Miktar: fark, // pozitif ise artı, negatif ise eksi
                        BirimFiyat: 0,
                        Aciklama: `Sayım Farkı (Fark: ${fark})`,
                        OlusturanKullaniciID: req.user?.KullaniciID
                    }
                });
            }
        }

        const updatedSayim = await prisma.sayimlar.update({
            where: { SayimID: id },
            data: { Durum: 'Kapatildi', BitisTarihi: new Date() }
        });

        res.json(updatedSayim);
    } catch (error) {
        res.status(500).json({ error: 'Sayım kapatılamadı' });
    }
};

export const updateSayimKalem = async (req: Request, res: Response) => {
    try {
        const kalemId = parseInt(req.params.kalemId as string);
        const { SayilanMiktar, ZayiMiktar } = req.body;

        const guncel = await prisma.sayimKalemleri.update({
            where: { SayimKalemID: kalemId },
            data: { SayilanMiktar, ZayiMiktar }
        });

        res.json(guncel);
    } catch (error) {
        res.status(500).json({ error: 'Sayım kalemi güncellenemedi' });
    }
};
