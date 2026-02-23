import { useState } from 'react';
import { Save } from 'lucide-react';

const Settings = () => {
    const [stokDisi, setStokDisi] = useState(false);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#111827]">Sistem Ayarları</h1>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#F6D64A] text-[#111827] font-semibold rounded-[14px] hover:bg-[#EFCB2E] transition-colors shadow-sm">
                    <Save className="w-4 h-4" />
                    Kaydet
                </button>
            </div>

            <div className="bg-white rounded-[20px] shadow-[var(--golge-kart)] p-6 max-w-2xl">
                <h3 className="text-lg font-semibold text-[#111827] mb-4">Genel Tercihler</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#6B7280] mb-1">Stok Dışı Satış (Eksi Stok İzni)</label>
                        <div className="flex items-center gap-3 mt-2">
                            <button
                                onClick={() => setStokDisi(true)}
                                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${stokDisi ? 'bg-[#111827] text-white' : 'bg-[#EEF2F6] text-[#6B7280] hover:bg-gray-200'}`}
                            >
                                Evet, İzin Ver
                            </button>
                            <button
                                onClick={() => setStokDisi(false)}
                                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${!stokDisi ? 'bg-[#111827] text-white' : 'bg-[#EEF2F6] text-[#6B7280] hover:bg-gray-200'}`}
                            >
                                Hayır, Engelle
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Bu ayar 'Hayır' olduğunda sistemde yeterli stok yoksa satış formuna izin verilmez.</p>
                    </div>

                    <hr className="border-[#E5E7EB] my-4" />

                    <div>
                        <label className="block text-sm font-medium text-[#6B7280] mb-1">Firma Adı / Slogan</label>
                        <input
                            type="text"
                            placeholder="Fatura vb. alanlarda görünecek isim"
                            className="w-full px-4 py-2 bg-[#F7F8FA] border-transparent rounded-[12px] text-sm focus:border-[#F6D64A] outline-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
