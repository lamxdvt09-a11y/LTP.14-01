
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gold w-10 h-10 flex items-center justify-center rounded-lg shadow-lg">
            <span className="text-white font-bold text-xl">LP</span>
          </div>
          <div className="hidden sm:block">
            <h1 className={`font-bold text-lg leading-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              LÂM THỊNH PHÁT
            </h1>
            <p className={`text-[10px] tracking-widest uppercase ${isScrolled ? 'text-gold' : 'text-gray-300'}`}>
              Architecture & Build
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Giới thiệu', 'Dịch vụ', 'Dự án', 'Báo giá nhanh'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className={`font-medium transition-colors hover:text-gold ${
                isScrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>

        <a 
          href="tel:0976066132" 
          className="gold-gradient text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg hover:brightness-110 transition-all active:scale-95"
        >
          Gọi ngay: 0976 066 132
        </a>
      </div>
    </header>
  );
};

export default Header;
