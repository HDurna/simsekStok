import { useState } from 'react';
import { Play, CopyCheck, AlertCircle } from 'lucide-react';

const Counts = () => {
    const [counts] = useState<any[]>([
        { SayimID: 1, SayimAdi: 'Şubat Sonu Sayım', Durum: 'Devam', BaslangicTarihi: new Date() }
    ]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#111827]">Sayımlar</h1>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#F6D64A] text-[#111827] font-semibold rounded-[14px] hover:bg-[#EFCB2E] transition-colors shadow-sm">
                    <Play className="w-4 h-4" />
                    Yeni Sayım Başlat
                </button>
            </div>

            <div className="bg-white rounded-[20px] shadow-[var(--golge-kart)] overflow-hidden">
                <table className="w-full text-sm text-left text-[#111827]">
                    <thead className="text-xs text-[#6B7280] uppercase bg-[#F7F8FA] border-b border-[#E5E7EB]">
                        <tr>
                            <th className="px-6 py-4 font-medium">Sayım ID</th>
                            <th className="px-6 py-4 font-medium">Adı</th>
                            <th className="px-6 py-4 font-medium">Başlangıç</th>
                            <th className="px-6 py-4 font-medium">Durum</th>
                            <th className="px-6 py-4 font-medium text-right">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {counts.length === 0 ? (
                            <tr><td colSpan={5} className="px-6 py-8 text-center text-gray-500">Kayıtlı sayım bulunamadı.</td></tr>
                        ) : (
                            counts.map((count) => (
                                <tr key={count.SayimID} className="border-b border-[#E5E7EB] hover:bg-[#EEF2F6]/50 transition-colors">
                                    <td className="px-6 py-4 font-medium">#{count.SayimID}</td>
                                    <td className="px-6 py-4">{count.SayimAdi}</td>
                                    <td className="px-6 py-4">{new Date(count.BaslangicTarihi).toLocaleString('tr-TR')}</td>
                                    <td className="px-6 py-4">
                                        {count.Durum === 'Devam' ? (
                                            <span className="flex items-center gap-1.5 bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full text-xs font-medium w-max">
                                                <AlertCircle className="w-3.5 h-3.5" /> Devam Ediyor
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1.5 bg-green-100 text-green-800 px-2.5 py-1 rounded-full text-xs font-medium w-max">
                                                <CopyCheck className="w-3.5 h-3.5" /> Kapatıldı
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">İçine Gir &rarr;</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Counts;
