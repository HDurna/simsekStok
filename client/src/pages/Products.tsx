import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Search, FileDown } from 'lucide-react';
import api from '../services/api';

const Products = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (error) {
            console.error('Ürünler yüklenemedi', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(p =>
        p.UrunAdi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.Barkod && p.Barkod.includes(searchTerm))
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#111827]">Ürünler</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] text-[#111827] rounded-[14px] hover:bg-gray-50 transition-colors shadow-sm">
                        <FileDown className="w-4 h-4" />
                        Toplu İşlemler
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#F6D64A] text-[#111827] font-semibold rounded-[14px] hover:bg-[#EFCB2E] transition-colors shadow-sm">
                        <Plus className="w-4 h-4" />
                        Yeni Ürün
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[20px] shadow-[var(--golge-kart)] overflow-hidden">
                <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
                    <div className="relative w-72">
                        <Search className="w-4 h-4 absolute left-3 top-3 text-[#6B7280]" />
                        <input
                            type="text"
                            placeholder="Ürün Ara (Barkod, Ad)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-[#F7F8FA] border-transparent rounded-[12px] text-sm focus:border-[#F6D64A] outline-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-[#111827]">
                        <thead className="text-xs text-[#6B7280] uppercase bg-[#F7F8FA] border-b border-[#E5E7EB]">
                            <tr>
                                <th className="px-6 py-4 font-medium">Barkod</th>
                                <th className="px-6 py-4 font-medium">Ürün Adı</th>
                                <th className="px-6 py-4 font-medium">Grup</th>
                                <th className="px-6 py-4 font-medium">Fiyat (₺)</th>
                                <th className="px-6 py-4 font-medium">Satış Durumu</th>
                                <th className="px-6 py-4 font-medium text-right">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Yükleniyor...</td></tr>
                            ) : filteredProducts.length === 0 ? (
                                <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Ürün bulunamadı.</td></tr>
                            ) : (
                                filteredProducts.map((product) => (
                                    <tr key={product.UrunID} className="border-b border-[#E5E7EB] hover:bg-[#EEF2F6]/50 transition-colors">
                                        <td className="px-6 py-4">{product.Barkod || '-'}</td>
                                        <td className="px-6 py-4 font-medium">{product.UrunAdi}</td>
                                        <td className="px-6 py-4">{product.Grubu || '-'}</td>
                                        <td className="px-6 py-4 font-semibold text-green-600">{product.Fiyat.toLocaleString('tr-TR')}</td>
                                        <td className="px-6 py-4">
                                            {product.SatisDurumu ? (
                                                <span className="bg-green-100 text-green-800 px-2.5 py-1 rounded-full text-xs font-medium">Aktif</span>
                                            ) : (
                                                <span className="bg-red-100 text-red-800 px-2.5 py-1 rounded-full text-xs font-medium">Pasif</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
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

export default Products;
