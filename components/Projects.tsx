
import React from 'react';

const Projects: React.FC = () => {
  const projects = [
    { title: "Biệt Thự Vườn Phú An", category: "Biệt Thự", img: "https://picsum.photos/id/101/600/400" },
    { title: "Nhà Phố Hiện Đại Ninh Kiều", category: "Nhà Phố", img: "https://picsum.photos/id/102/600/400" },
    { title: "Khách Sạn Luxury Cần Thơ", category: "Khách Sạn", img: "https://picsum.photos/id/103/600/400" },
    { title: "Nhà Cao Tầng Hưng Phú", category: "Nhà Cao Tầng", img: "https://picsum.photos/id/104/600/400" },
    { title: "Biệt Thự Cổ Điển Bình Thủy", category: "Biệt Thự", img: "https://picsum.photos/id/106/600/400" },
    { title: "Văn Phòng Đại Diện", category: "Công Trình Khác", img: "https://picsum.photos/id/107/600/400" }
  ];

  return (
    <section id="dự-án" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Công Trình <span className="text-gold">Tiêu Biểu</span></h2>
            <p className="text-gray-600">
              Khám phá những không gian kiến trúc độc đáo mà chúng tôi đã tâm huyết kiến tạo cho khách hàng khắp miền Tây.
            </p>
          </div>
          <button className="text-gold font-bold border-b-2 border-gold pb-1 hover:text-[#B38E4A] hover:border-[#B38E4A] transition-all">
            Xem tất cả dự án
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer shadow-xl">
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-gold text-sm font-bold tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75">
                  {project.category}
                </span>
                <h3 className="text-white text-2xl font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform delay-100">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
