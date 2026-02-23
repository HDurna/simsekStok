import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const products = await prisma.urunler.findMany({
            orderBy: { UrunID: 'desc' }
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Ürünler getirilemedi' });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) return res.status(400).json({ error: 'Geçersiz ID' });

        const product = await prisma.urunler.findUnique({ where: { UrunID: id } });
        if (!product) return res.status(404).json({ error: 'Ürün bulunamadı' });

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Ürün getirilemedi' });
    }
};

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { UrunAdi, Grubu, SatisDurumu, Fiyat, Maliyet, Barkod } = req.body;

        if (Barkod) {
            const existing = await prisma.urunler.findUnique({ where: { Barkod: Barkod } });
            if (existing) {
                res.status(400).json({ error: 'Bu barkod zaten kullanılıyor' });
                return;
            }
        }

        const newProduct = await prisma.urunler.create({
            data: {
                UrunAdi,
                Grubu,
                SatisDurumu: SatisDurumu ?? true,
                Fiyat: Fiyat ?? 0,
                Maliyet: Maliyet ?? 0,
                Barkod
            }
        });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Ürün oluşturulamadı' });
    }
};

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) return res.status(400).json({ error: 'Geçersiz ID' });

        const { UrunAdi, Grubu, SatisDurumu, Fiyat, Maliyet, Barkod } = req.body;

        if (Barkod) {
            const existing = await prisma.urunler.findUnique({ where: { Barkod: Barkod } });
            if (existing && existing.UrunID !== id) {
                res.status(400).json({ error: 'Bu barkod başka bir üründe kullanılıyor' });
                return;
            }
        }

        const updated = await prisma.urunler.update({
            where: { UrunID: id },
            data: { UrunAdi, Grubu, SatisDurumu, Fiyat, Maliyet, Barkod }
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Ürün güncellenemedi' });
    }
};

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) return res.status(400).json({ error: 'Geçersiz ID' });

        await prisma.urunler.delete({ where: { UrunID: id } });
        res.json({ message: 'Ürün silindi' });
    } catch (error) {
        res.status(500).json({ error: 'Ürün silinemedi' });
    }
};
