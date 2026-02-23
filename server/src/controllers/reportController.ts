import { Request, Response } from 'express';
import prisma from '../prisma';

export const getDailySalesReport = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate } = req.query;

        let whereClause: any = { HareketTuru: 'Cikis' };
        if (startDate && endDate) {
            whereClause.OlusturmaTarihi = {
                gte: new Date(startDate as string),
                lte: new Date(endDate as string)
            };
        }

        const sales = await prisma.stokHareketleri.findMany({
            where: whereClause,
            include: { Urun: true, Kullanici: { select: { KullaniciAdi: true } } },
            orderBy: { OlusturmaTarihi: 'desc' }
        });

        res.json(sales);
    } catch (error) {
        res.status(500).json({ error: 'Satış raporu alınamadı' });
    }
};

export const getLossReport = async (req: Request, res: Response) => {
    try {
        const { startDate, endDate } = req.query;

        let whereClause: any = { HareketTuru: 'Zayi' };
        if (startDate && endDate) {
            whereClause.OlusturmaTarihi = {
                gte: new Date(startDate as string),
                lte: new Date(endDate as string)
            };
        }

        const losses = await prisma.stokHareketleri.findMany({
            where: whereClause,
            include: { Urun: true, Kullanici: { select: { KullaniciAdi: true } } },
            orderBy: { OlusturmaTarihi: 'desc' }
        });

        res.json(losses);
    } catch (error) {
        res.status(500).json({ error: 'Zayi raporu alınamadı' });
    }
};
