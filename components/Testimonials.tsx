
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Anh Hoàng Nam",
      role: "Chủ Biệt Thự Phú An",
      content: "Tôi rất hài lòng với sự tận tâm của đội ngũ Lâm Thịnh Phát. Giá cả rất hợp lý so với chất lượng và độ sang trọng mà căn nhà mang lại.",
      avatar: "https://picsum.photos/id/64/100/100"
    },
    {
      name: "Chị Minh Thư",
      role: "Chủ Khách Sạn Cần Thơ",
      content: "Thiết kế hiện đại, thông minh. Quy trình thi công chuyên nghiệp và đúng tiến độ. Đặc biệt là chế độ bảo hành 10 năm khiến tôi rất an tâm.",
      avatar: "https://picsum.photos/id/65/100/100"
    },
    {
      name: "Chú Sáu Dân",
      role: "Nhà Phố Ninh Kiều",
      content: "Công ty làm việc rất uy tín, không phát sinh chi phí ngoài hợp đồng. Đội thợ tay nghề cao, hoàn thiện rất sắc sảo.",
      avatar: "https://picsum.photos/id/91/100/100"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Khách Hàng Nói Gì?</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Sự hài lòng của khách hàng là thước đo chính xác nhất cho uy tín và chất lượng của chúng tôi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
              <div className="text-gold text-5xl font-serif absolute top-4 right-8 opacity-20">"</div>
              <div className="flex items-center gap-4 mb-6">
                <img src={item.avatar} alt={item.name} className="w-16 h-16 rounded-full object-cover border-2 border-gold/20" />
                <div>
                  <h4 className="font-bold text-gray-900">{item.name}</h4>
                  <p className="text-xs text-gold uppercase font-bold tracking-wider">{item.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                {item.content}
              </p>
              <div className="mt-6 flex text-gold gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
