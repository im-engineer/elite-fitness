import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Bell, Settings } from 'lucide-react';

interface NavbarProps {
    title?: string;
    subtitle?: string;
}

export function Navbar({ title, subtitle }: NavbarProps) {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const data = localStorage.getItem('user');
    const user = data ? JSON.parse(data) : null;


    const role = user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : '';
    const displayTitle = title || (role ? `${role} Dashboard` : 'Dashboard');
    const username = user?.fullName;

    return (
        <div className="mb-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold text-[#1e2a3a] mb-2">{displayTitle}</h1>
                    <p className="text-[#5a6675]">{subtitle || `Welcome back, ${username}`}</p>
                </div>
                <div className="flex items-center gap-3">
                    {user?.role === 'admin' && (
                        <>
                            <button className="px-4 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
                                <Bell className="w-5 h-5" />
                            </button>
                            <Link to="/admin/settings" className="px-4 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all">
                                <Settings className="w-5 h-5" />
                            </Link>
                        </>
                    )}
                    <button
                        onClick={handleLogout}
                        className="px-6 py-3 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 text-[#1e2a3a] hover:bg-white/50 transition-all flex items-center gap-2"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
}