import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAllSettings = async (req: Request, res: Response) => {
    try {
        const settings = await prisma.ayarlar.findMany();
        // Key-Value nesnesine dönüştür
        const config = settings.reduce((acc: any, curr: any) => {
            acc[curr.Anahtar] = curr.Deger;
            return acc;
        }, {});

        res.json(config);
    } catch (error) {
        res.status(500).json({ error: 'Ayarlar getirilemedi' });
    }
};

export const updateSettings = async (req: Request, res: Response) => {
    try {
        const settingsObj = req.body;

        const promises = Object.entries(settingsObj).map(([key, value]) => {
            return prisma.ayarlar.upsert({
                where: { Anahtar: key },
                update: { Deger: String(value) },
                create: { Anahtar: key, Deger: String(value) }
            });
        });

        await Promise.all(promises);
        res.json({ message: 'Ayarlar başarıyla güncellendi' });
    } catch (error) {
        res.status(500).json({ error: 'Ayarlar güncellenemedi' });
    }
};
