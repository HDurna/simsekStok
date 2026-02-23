import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret_antigravity_key_2026';

export const login = async (req: Request, res: Response) => {
    try {
        const { kullaniciAdi, sifre } = req.body;

        const user = await prisma.kullanicilar.findUnique({
            where: { KullaniciAdi: kullaniciAdi },
            include: { Rol: true }
        });

        if (!user || !user.AktifMi) {
            res.status(401).json({ error: 'Geçersiz kullanıcı adı veya şifre' });
            return;
        }

        const isMatch = await bcrypt.compare(sifre, user.SifreHash);
        if (!isMatch) {
            res.status(401).json({ error: 'Geçersiz kullanıcı adı veya şifre' });
            return;
        }

        const token = jwt.sign(
            { KullaniciID: user.KullaniciID, RolAdi: user.Rol.RolAdi },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({ token, kullanici: { id: user.KullaniciID, ad: user.KullaniciAdi, rol: user.Rol.RolAdi } });
    } catch (error) {
        res.status(500).json({ error: 'Giriş işlemi başarısız' });
    }
};
