import { Bell, Search } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white border-b border-[#E5E7EB] h-20 flex items-center justify-between px-8">
            <div className="relative w-96">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-[#6B7280]" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-2.5 bg-[#F7F8FA] border-transparent rounded-[14px] text-sm text-[#111827] placeholder-[#6B7280] focus:border-[#F6D64A] focus:bg-white focus:ring-1 focus:ring-[#F6D64A] outline-none transition-all"
                    placeholder="Ürün, barkod veya belge no ara..."
                />
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 text-[#6B7280] hover:text-[#111827] transition-colors rounded-full hover:bg-[#EEF2F6]">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
                <button className="bg-[#111827] text-white px-5 py-2.5 rounded-[14px] text-sm font-semibold hover:bg-gray-800 transition-colors shadow-sm">
                    Yeni İşlem
                </button>
            </div>
        </header>
    );
};

export default Header;
