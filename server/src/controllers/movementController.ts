import { Request, Response } from 'express';
import prisma from '../prisma';
import { AuthRequest } from '../middleware/authMiddleware';

export const getAllMovements = async (req: Request, res: Response) => {
    try {
        const movements = await prisma.stokHareketleri.findMany({
            include: { Urun: true, Kullanici: { select: { KullaniciAdi: true } } },
            orderBy: { OlusturmaTarihi: 'desc' },
            take: 200 // Performans için şimdilik limitli
        });
        res.json(movements);
    } catch (error) {
        res.status(500).json({ error: 'Hareketler getirilemedi' });
    }
};

export const createMovement = async (req: AuthRequest, res: Response) => {
    try {
        const { UrunID, HareketTuru, Miktar, BirimFiyat, Aciklama, BelgeNo } = req.body;

        if (!UrunID || !HareketTuru || !Miktar) {
            res.status(400).json({ error: 'Eksik bilgi' });
            return;
        }

        if (Miktar <= 0) {
            res.status(400).json({ error: 'Miktar pozitif olmalıdır' });
            return;
        }

        // Stok Dışı Satış Kontrolü
        if (HareketTuru === 'Cikis') {
            const ayar = await prisma.ayarlar.findUnique({ where: { Anahtar: 'StokDisiSatis' } });
            const stokDisiSatisIzin = ayar?.Deger === 'Evet';

            if (!stokDisiSatisIzin) {
                // Mevcut stoğu hesapla
                const stokHareketleri = await prisma.stokHareketleri.findMany({ where: { UrunID: parseInt(UrunID) } });
                let mevcutStok = 0;
                stokHareketleri.forEach((h: any) => {
                    if (h.HareketTuru === 'Giris' || (h.HareketTuru === 'SayimDuzeltme' && h.Miktar > 0)) {
                        mevcutStok += h.Miktar;
                    } else if (h.HareketTuru === 'Cikis' || h.HareketTuru === 'Zayi' || (h.HareketTuru === 'SayimDuzeltme' && h.Miktar < 0)) {
                        mevcutStok -= Math.abs(h.Miktar);
                    }
                });

                if (mevcutStok < Miktar) {
                    res.status(400).json({ error: `Stok yetersiz. Mevcut stok: ${mevcutStok}` });
                    return;
                }
            }
        }

        const newMovement = await prisma.stokHareketleri.create({
            data: {
                UrunID: parseInt(UrunID),
                HareketTuru,
                Miktar: parseFloat(Miktar),
                BirimFiyat: BirimFiyat ? parseFloat(BirimFiyat) : 0,
                Aciklama,
                BelgeNo,
                OlusturanKullaniciID: req.user?.KullaniciID
            }
        });

        res.status(201).json(newMovement);
    } catch (error) {
        res.status(500).json({ error: 'Hareket oluşturulamadı' });
    }
};
