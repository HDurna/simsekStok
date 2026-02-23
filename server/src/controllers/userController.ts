import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../prisma';

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.kullanicilar.findMany({
            include: { Rol: true },
            orderBy: { KullaniciID: 'desc' }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: 'Kullanıcılar getirilemedi' });
    }
};

export const createUser = async (req: Request, res: Response) => {
    try {
        const { kullaniciAdi, sifre, rolID, aktifMi } = req.body;
        const mevcutKullanici = await prisma.kullanicilar.findUnique({ where: { KullaniciAdi: kullaniciAdi } });
        if (mevcutKullanici) {
            res.status(400).json({ error: 'Bu kullanıcı adı zaten alınmış' });
            return;
        }
        const sifreHash = await bcrypt.hash(sifre, 10);
        const yeniKullanici = await prisma.kullanicilar.create({
            data: {
                KullaniciAdi: kullaniciAdi,
                SifreHash: sifreHash,
                RolID: rolID,
                AktifMi: aktifMi ?? true
            },
            include: { Rol: true }
        });
        res.status(201).json(yeniKullanici);
    } catch (error) {
        res.status(500).json({ error: 'Kullanıcı oluşturulamadı' });
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
            res.status(400).json({ error: 'Geçersiz ID' });
            return;
        }
        const { kullaniciAdi, sifre, rolID, aktifMi } = req.body;
        let updateData: any = { KullaniciAdi: kullaniciAdi, RolID: rolID, AktifMi: aktifMi };

        if (sifre) {
            updateData.SifreHash = await bcrypt.hash(sifre, 10);
        }

        const updated = await prisma.kullanicilar.update({
            where: { KullaniciID: id },
            data: updateData,
            include: { Rol: true }
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ error: 'Kullanıcı güncellenemedi' });
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id as string);
        if (isNaN(id)) {
            res.status(400).json({ error: 'Geçersiz ID' });
            return;
        }
        await prisma.kullanicilar.delete({ where: { KullaniciID: id } });
        res.json({ message: 'Kullanıcı başarıyla silindi' });
    } catch (error) {
        res.status(500).json({ error: 'Kullanıcı silinemedi' });
    }
};
