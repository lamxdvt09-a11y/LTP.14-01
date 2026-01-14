
import React from 'react';

const Footer: React.FC = () => {
  const mapUrl = "https://maps.app.goo.gl/H7reNbUQ7YhwXL6J6";
  // Link nhúng trực tiếp từ Google Maps cho vị trí Lâm Thịnh Phát
  const embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.965682928503!2d105.787625!3d10.01955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a0629e6e333555%3A0xb7e945c267c7e57c!2zQ8O0bmcgVHkgVE5ISCBUxrAgVuG6pW4gVGhp4bq_dCBL4bq_IFjDonkgROG7sW5nIEzDom0gVGjhu4tuaCBQaMOhdA!5e0!3m2!1svi!2s!4v1740500000000!5m2!1svi!2s";

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Column 1: Thông tin liên hệ */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gold w-10 h-10 flex items-center justify-center rounded-lg shadow-lg">
                <span className="text-white font-bold text-xl">LP</span>
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight uppercase tracking-tight">Lâm Thịnh Phát</h3>
                <p className="text-[10px] text-gold tracking-widest uppercase font-bold">Architecture & Build</p>
              </div>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed max-w-sm text-sm">
              Đơn vị dẫn đầu trong kiến trúc và xây dựng cao cấp tại Cần Thơ. Chúng tôi mang đến giải pháp "Chìa khóa trao tay" với chất lượng vượt trội.
            </p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span className="text-gray-300">07b11 KDC Phú An - P.Hưng Phú - Cái Răng - Cần Thơ.</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span className="text-gray-300 font-bold">0976 066 132</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
                <span className="text-gray-300">lamthinhphat.cantho@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Column 2: Bản đồ Google Maps (Theo đúng mẫu thiết kế) */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-8 bg-gold rounded-full"></div>
              <h4 className="text-xl font-extrabold uppercase tracking-widest text-white">Vị trí văn phòng</h4>
            </div>
            
            <div className="relative group rounded-2xl overflow-hidden shadow-2xl bg-[#1a1a1a] h-64 border border-white/5">
              {/* Overlay cho hiệu ứng grayscale */}
              <div className="absolute inset-0 z-10 pointer-events-none bg-black/10 group-hover:bg-transparent transition-all duration-500"></div>
              
              <iframe 
                src={embedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(1) contrast(1.2) brightness(0.8)' }} 
                className="group-hover:filter-none transition-all duration-700"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Vị trí Lâm Thịnh Phát"
              ></iframe>

              {/* Button Mở bản đồ */}
              <div className="absolute bottom-4 right-4 z-20">
                <a 
                  href={mapUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[#333333]/80 backdrop-blur-md text-white border border-white/20 px-5 py-2.5 rounded-full text-xs font-bold shadow-xl hover:bg-gold hover:border-gold transition-all duration-300 flex items-center gap-2"
                >
                  Mở bản đồ lớn
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                </a>
              </div>
            </div>
            <p className="text-[11px] text-gray-500 mt-4 italic text-center font-medium tracking-wide">
              07b11 KDC Phú An, Quận Cái Răng, TP Cần Thơ
            </p>
          </div>

          {/* Column 3: Liên kết & Kết nối */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1.5 h-8 bg-gold rounded-full"></div>
              <h4 className="text-xl font-extrabold uppercase tracking-widest text-white">Liên kết nhanh</h4>
            </div>
            <ul className="grid grid-cols-2 gap-y-4">
              {['Trang chủ', 'Giới thiệu', 'Dự án', 'Dịch vụ', 'Báo giá', 'Tuyển dụng'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-gold transition-colors flex items-center gap-2 text-sm group">
                    <span className="w-1 h-1 bg-gold rounded-full group-hover:scale-150 transition-transform"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <h5 className="font-bold mb-4 text-xs uppercase tracking-[0.2em] text-gold">Mạng xã hội</h5>
              <div className="flex gap-4">
                {[
                  { name: 'Facebook', icon: 'FB' },
                  { name: 'Zalo', icon: 'ZL' },
                  { name: 'Youtube', icon: 'YT' },
                  { name: 'TikTok', icon: 'TK' }
                ].map((social) => (
                  <a key={social.name} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-gold hover:scale-110 transition-all border border-white/10 text-[10px] font-black">
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 text-center">
          <p className="text-gray-600 text-[11px] uppercase tracking-widest mb-2 font-bold">
            Uy Tín - Chất Lượng - Tạo Niềm Tin
          </p>
          <p className="text-gray-500 text-[10px]">
            © {new Date().getFullYear()} - Công ty TNHH Tư vấn Thiết kế Xây dựng Lâm Thịnh Phát. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
