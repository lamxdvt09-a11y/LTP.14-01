
import React from 'react';

const LeadMagnet: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Cảm ơn bạn! Chúng tôi sẽ gửi mẫu nhà qua Email của bạn sớm nhất.');
  };

  return (
    <section id="báo-giá-nhanh" className="py-20 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-gold/10 rounded-full blur-3xl"></div>
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-gray-200/50 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-[#1A1A1A] rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <span className="text-gold font-bold mb-4 block">QUÀ TẶNG ĐẶC BIỆT</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Nhận Ngay <span className="text-gold">100 Mẫu Nhà</span> Đẹp Miễn Phí
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              Bộ sưu tập những mẫu thiết kế Khách sạn, Biệt thự và Nhà phố xu hướng nhất năm 2024, được thiết kế riêng cho khí hậu miền Tây.
            </p>
            <ul className="space-y-4 mb-8">
              {['Bản vẽ kiến trúc chi tiết', 'Dự toán chi phí xây dựng', 'Tư vấn phong thủy miễn phí'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/80">
                  <div className="bg-gold rounded-full p-1">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 bg-white p-8 md:p-16">
            <h3 className="text-2xl font-bold mb-8 text-gray-800">Điền thông tin nhận mẫu nhà</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Nguyễn Văn A"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold focus:border-gold transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại *</label>
                <input 
                  type="tel" 
                  required
                  placeholder="09xx xxx xxx"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold focus:border-gold transition-all outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email của bạn</label>
                <input 
                  type="email" 
                  placeholder="example@gmail.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold focus:border-gold transition-all outline-none"
                />
              </div>
              <button 
                type="submit" 
                className="w-full gold-gradient text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-gold/20 hover:scale-[1.01] transition-all active:scale-[0.98]"
              >
                Gửi Mẫu Nhà Cho Tôi
              </button>
              <p className="text-center text-xs text-gray-500 italic">
                * Chúng tôi cam kết bảo mật thông tin khách hàng tuyệt đối.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
