import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, AlertTriangle, FileDown } from 'lucide-react';
import api from '../services/api';

const Movements = () => {
    const [movements, setMovements] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchMovements = async () => {
        try {
            const res = await api.get('/movements');
            setMovements(res.data);
        } catch (error) {
            console.error('Hareketler yüklenemedi', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovements();
    }, []);

    const getIcon = (type: string) => {
        switch (type) {
            case 'Giris': return <ArrowDownRight className="w-5 h-5 text-green-600" />;
            case 'Cikis': return <ArrowUpRight className="w-5 h-5 text-red-600" />;
            case 'Zayi': return <AlertTriangle className="w-5 h-5 text-orange-600" />;
            default: return <ArrowDownRight className="w-5 h-5 text-blue-600" />;
        }
    };

    const getStyle = (type: string) => {
        switch (type) {
            case 'Giris': return 'bg-green-100 text-green-800';
            case 'Cikis': return 'bg-red-100 text-red-800';
            case 'Zayi': return 'bg-orange-100 text-orange-800';
            default: return 'bg-blue-100 text-blue-800'; // Sayım düzeltme vb.
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#111827]">Stok Hareketleri</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] text-[#111827] rounded-[14px] hover:bg-gray-50 transition-colors shadow-sm">
                        <FileDown className="w-4 h-4" />
                        Excel Aktar
                    </button>
                    <button className="px-4 py-2 bg-[#F6D64A] text-[#111827] font-semibold rounded-[14px] hover:bg-[#EFCB2E] transition-colors shadow-sm">
                        Yeni Hareket Gir
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[20px] shadow-[var(--golge-kart)] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[#111827]">
                        <thead className="text-xs text-[#6B7280] uppercase bg-[#F7F8FA] border-b border-[#E5E7EB]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Tür</th>
                                <th className="px-6 py-4 font-medium">Tarih</th>
                                <th className="px-6 py-4 font-medium">Ürün</th>
                                <th className="px-6 py-4 font-medium">Miktar</th>
                                <th className="px-6 py-4 font-medium">Birim Fiyat</th>
                                <th className="px-6 py-4 font-medium">Belge No</th>
                                <th className="px-6 py-4 font-medium">Kullanıcı</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-500">Yükleniyor...</td></tr>
                            ) : movements.length === 0 ? (
                                <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-500">Hareket bulunamadı.</td></tr>
                            ) : (
                                movements.map((mov) => (
                                    <tr key={mov.HareketID} className="border-b border-[#E5E7EB] hover:bg-[#EEF2F6]/50 transition-colors">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className={`p-2 rounded-lg ${getStyle(mov.HareketTuru).split(' ')[0]}`}>
                                                {getIcon(mov.HareketTuru)}
                                            </div>
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStyle(mov.HareketTuru)}`}>
                                                {mov.HareketTuru}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">{new Date(mov.OlusturmaTarihi).toLocaleString('tr-TR')}</td>
                                        <td className="px-6 py-4 font-medium">{mov.Urun?.UrunAdi || 'Bilinmiyor'}</td>
                                        <td className="px-6 py-4 font-semibold">{mov.Miktar}</td>
                                        <td className="px-6 py-4">₺{mov.BirimFiyat}</td>
                                        <td className="px-6 py-4 text-[#6B7280]">{mov.BelgeNo || '-'}</td>
                                        <td className="px-6 py-4">{mov.Kullanici?.KullaniciAdi || 'Sistem'}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Movements;
