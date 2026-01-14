
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: 'url("https://picsum.photos/id/122/1920/1080")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.5)'
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <h2 className="text-gold font-bold tracking-[0.2em] mb-4 text-sm md:text-base animate-fade-in">
            THIẾT KẾ XÂY DỰNG LÂM THỊNH PHÁT
          </h2>
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Kiến Tạo Không Gian Sống <span className="text-gold">Đẳng Cấp</span> Tại Cần Thơ
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl font-light italic">
            "Uy Tín - Chất Lượng - Tạo Niềm Tin" - Cam kết bảo hành kết cấu & chống thấm lên đến 10 năm.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gold hover:bg-[#B38E4A] text-white px-10 py-4 rounded-lg font-bold text-lg shadow-2xl transition-all transform hover:scale-105 active:scale-95">
              Tư vấn miễn phí
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-lg font-bold text-lg transition-all active:scale-95">
              Xem dự án mẫu
            </button>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-10 left-0 right-0 z-10 hidden lg:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-white/70 border-t border-white/20 pt-8">
            <div className="flex items-center gap-3">
              <span className="text-gold text-2xl font-bold">10+</span>
              <span className="text-sm">Năm Kinh Nghiệm</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold text-2xl font-bold">500+</span>
              <span className="text-sm">Công Trình Đã Thi Công</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold text-2xl font-bold">100%</span>
              <span className="text-sm">Khách Hàng Hài Lòng</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-gold text-2xl font-bold">10Y</span>
              <span className="text-sm">Bảo Hành Kết Cấu</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
