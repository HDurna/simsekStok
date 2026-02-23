

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-[#111827]">Gösterge Paneli</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Metric Cards */}
                <div className="bg-white p-6 rounded-[20px] shadow-[var(--golge-kart)]">
                    <h3 className="text-sm font-medium text-[#6B7280]">Toplam Satış</h3>
                    <p className="mt-2 text-3xl font-bold text-[#111827]">₺12,450</p>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-green-500 font-medium">+15%</span>
                        <span className="ml-2 text-[#6B7280]">geçen haftaya göre</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-[20px] shadow-[var(--golge-kart)]">
                    <h3 className="text-sm font-medium text-[#6B7280]">Toplam Ürün</h3>
                    <p className="mt-2 text-3xl font-bold text-[#111827]">1,204</p>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-green-500 font-medium">+2 YENİ</span>
                        <span className="ml-2 text-[#6B7280]">bu hafta</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-[20px] shadow-[var(--golge-kart)]">
                    <h3 className="text-sm font-medium text-[#6B7280]">Aktif Sayım</h3>
                    <p className="mt-2 text-3xl font-bold text-[#f59e0b]">1 Adet</p>
                    <div className="mt-4 flex items-center text-sm">
                        <span className="text-[#3b82f6] font-medium cursor-pointer">Sayıma Git &rarr;</span>
                    </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-[20px] shadow-[var(--golge-kart)] h-96 flex justify-center items-center text-[#6B7280]">
                Grafik Alanı (Yakında)
            </div>
        </div>
    );
};

export default Dashboard;
