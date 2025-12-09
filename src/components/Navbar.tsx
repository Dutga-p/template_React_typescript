import { useState, useEffect } from 'react';

interface NavbarProps {
    logo: string;
    companyName: string;
    currentView: string;
    onViewChange: (view: 'home' | 'properties' | 'about' | 'contact') => void;
}

export default function Navbar({ logo, companyName, currentView, onViewChange }: NavbarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (view: 'home' | 'properties' | 'about' | 'contact') => {
        onViewChange(view);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl border-b border-white/10 py-4 z-[1000] transition-all duration-300 ${isScrolled ? 'shadow-2xl shadow-black/50 py-3' : ''}`}>
            <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
                <div className="cursor-pointer group" onClick={() => handleNavClick('home')}>
                    <img src={logo} alt={companyName} className="h-[50px] transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_15px_rgba(37,99,235,0.5)]" />
                </div>

                <button
                    className="md:hidden border-none text-white text-xl cursor-pointer w-11 h-11 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle navigation"
                >
                    {isMobileMenuOpen ? '✕' : '☰'}
                </button>

                <ul className={`flex gap-2 list-none md:flex-row md:static md:bg-transparent md:p-0 md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} fixed top-[70px] left-0 right-0 backdrop-blur-xl flex-col p-6 gap-2 transition-transform duration-300 border-b border-white/10 md:border-0 shadow-2xl md:shadow-none`}>
                    {[
                        { view: 'home' as const, label: 'Home' },
                        { view: 'properties' as const, label: 'Properties' },
                        { view: 'about' as const, label: 'About' },
                        { view: 'contact' as const, label: 'Contact' }
                    ].map(({ view, label }) => (
                        <li key={view}>
                            <a
                                className={`text-slate-300 font-semibold p-2 rounded-xl transition-all duration-300 relative cursor-pointer flex items-center gap-2.5 text-[15px] ${currentView === view
                                    ? 'text-white bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] shadow-lg shadow-blue-500/40'
                                    : 'hover:text-white hover:bg-white/10'
                                    }`}
                                onClick={() => handleNavClick(view)}
                            >
                                <span className="text-base">{label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
