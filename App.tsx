
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LeadMagnet from './components/LeadMagnet';
import AIAssistant from './components/AIAssistant';
import ConstructionCalculator from './components/ConstructionCalculator';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <LeadMagnet />
        <AIAssistant />
        <ConstructionCalculator />
        <section id="services" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Dịch Vụ Của Chúng Tôi</h2>
              <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Lâm Thịnh Phát cung cấp giải pháp trọn gói từ khâu tư vấn thiết kế đến thi công hoàn thiện, đảm bảo chất lượng và thẩm mỹ cao nhất.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Thiết Kế Kiến Trúc", desc: "Sáng tạo những không gian sống đẳng cấp, mang đậm dấu ấn cá nhân của gia chủ.", icon: "🏛️" },
                { title: "Thi Công Trọn Gói", desc: "Cam kết tiến độ, chất lượng và bảo hành kết cấu lên đến 10 năm.", icon: "🏗️" },
                { title: "Nội Thất Sang Trọng", desc: "Hoàn thiện không gian bên trong với phong cách hiện đại và tinh tế.", icon: "🛋️" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-gold transition-transform hover:-translate-y-2">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Projects />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
