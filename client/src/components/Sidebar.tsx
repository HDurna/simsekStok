import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, ArrowRightLeft, ClipboardList, TrendingUp, Settings, Users } from 'lucide-react';

const Sidebar = () => {
    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
        { name: 'Ürünler', icon: Package, path: '/products' },
        { name: 'Hareketler', icon: ArrowRightLeft, path: '/movements' },
        { name: 'Sayım', icon: ClipboardList, path: '/counts' },
        { name: 'Raporlar', icon: TrendingUp, path: '/reports' },
        { name: 'Kullanıcılar', icon: Users, path: '/users' },
        { name: 'Ayarlar', icon: Settings, path: '/settings' },
    ];

    return (
        <div className="w-64 bg-white border-r border-[#E5E7EB] h-screen flex flex-col">
            <div className="p-6 flex items-center justify-center border-b border-[#E5E7EB]">
                <h1 className="text-2xl font-bold text-[#111827]">
                    <span className="text-[#F6D64A]">Şimşek</span>Stok
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-[14px] transition-all duration-200 ${isActive
                                ? 'bg-[#F6D64A]/10 text-[#111827] font-semibold shadow-sm'
                                : 'text-[#6B7280] hover:bg-[#EEF2F6] hover:text-[#111827]'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon className={`w-5 h-5 ${isActive ? 'text-[#EFCB2E]' : 'text-[#6B7280]'}`} />
                                <span>{item.name}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-[#E5E7EB]">
                <div className="flex items-center gap-3 px-4 py-3 bg-[#F7F8FA] rounded-[14px]">
                    <div className="w-8 h-8 rounded-full bg-[#F6D64A] flex items-center justify-center text-[#111827] font-bold">
                        A
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-[#111827]">Admin</span>
                        <span className="text-xs text-[#6B7280]">Yönetici</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
