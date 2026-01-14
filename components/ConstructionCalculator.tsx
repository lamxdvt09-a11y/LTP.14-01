
import React, { useState, useMemo } from 'react';

const ConstructionCalculator: React.FC = () => {
  // Input states
  const [width, setWidth] = useState<number>(5);
  const [length, setLength] = useState<number>(20);
  const [floors, setFloors] = useState<number>(1);
  const [foundationType, setFoundationType] = useState<'single' | 'pile'>('pile');
  const [roofType, setRoofType] = useState<'tole' | 'tile' | 'concrete'>('concrete');
  const [packageType, setPackageType] = useState<number>(4750000);
  const [hasBasement, setHasBasement] = useState<boolean>(false);

  // Constants for coefficients
  const COEFF = {
    FOUNDATION_SINGLE: 0.4,
    FOUNDATION_PILE: 0.5,
    FLOOR: 1.0,
    ROOF_TOLE: 0.3,
    ROOF_TILE: 0.7,
    ROOF_CONCRETE: 0.5,
    BASEMENT: 1.5
  };

  // Calculation logic
  const results = useMemo(() => {
    const baseArea = width * length;
    const foundationArea = baseArea * (foundationType === 'single' ? COEFF.FOUNDATION_SINGLE : COEFF.FOUNDATION_PILE);
    const floorsArea = baseArea * floors;
    const roofArea = baseArea * (
      roofType === 'tole' ? COEFF.ROOF_TOLE : 
      roofType === 'tile' ? COEFF.ROOF_TILE : 
      COEFF.ROOF_CONCRETE
    );
    const basementArea = hasBasement ? baseArea * COEFF.BASEMENT : 0;
    
    const totalArea = foundationArea + floorsArea + roofArea + basementArea;
    const totalPrice = totalArea * packageType;

    return {
      baseArea,
      foundationArea,
      floorsArea,
      roofArea,
      basementArea,
      totalArea,
      totalPrice
    };
  }, [width, length, floors, foundationType, roofType, packageType, hasBasement]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(val);
  };

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden" id="construction-calculator">
      <div className="container mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold tracking-widest uppercase mb-4">
            Báo giá tự động
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6">
            Dự Toán Chi Phí <span className="text-gold">Xây Dựng</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">
            Công cụ tính toán diện tích quy đổi và đơn giá chuẩn kỹ thuật của Lâm Thịnh Phát, giúp bạn lập kế hoạch tài chính chính xác.
          </p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
          
          {/* LEFT: Input Form */}
          <div className="lg:w-5/12 bg-white rounded-[2rem] p-8 md:p-10 shadow-xl border border-gray-100">
            <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 bg-gold text-white rounded-full flex items-center justify-center text-sm">1</span>
              Thông số công trình
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Chiều rộng (m)</label>
                  <input 
                    type="number" 
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Chiều dài (m)</label>
                  <input 
                    type="number" 
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Số tầng (bao gồm trệt)</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="range" min="1" max="10" step="1"
                    value={floors}
                    onChange={(e) => setFloors(Number(e.target.value))}
                    className="flex-grow accent-gold"
                  />
                  <span className="w-12 text-center font-black text-xl text-gold">{floors}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Loại móng</label>
                  <select 
                    value={foundationType}
                    onChange={(e) => setFoundationType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-gold font-medium cursor-pointer"
                  >
                    <option value="single">Móng đơn (40%)</option>
                    <option value="pile">Móng cọc (50%)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Loại mái</label>
                  <select 
                    value={roofType}
                    onChange={(e) => setRoofType(e.target.value as any)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-gold font-medium cursor-pointer"
                  >
                    <option value="tole">Mái Tole (30%)</option>
                    <option value="tile">Mái Ngói (70%)</option>
                    <option value="concrete">Mái Bê tông (50%)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Gói thầu & Đơn giá</label>
                <select 
                  value={packageType}
                  onChange={(e) => setPackageType(Number(e.target.value))}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-gold font-bold text-gold cursor-pointer"
                >
                  <optgroup label="Xây Thô">
                    <option value={3500000}>Gói trung bình: 3.500.000đ/m2</option>
                    <option value={3800000}>Gói khá: 3.800.000đ/m2</option>
                  </optgroup>
                  <optgroup label="Trọn Gói (Chìa khóa trao tay)">
                    <option value={4750000}>Gói trung bình: 4.750.000đ/m2</option>
                    <option value={5500000}>Gói khá: 5.500.000đ/m2</option>
                    <option value={6500000}>Gói cao cấp: 6.500.000đ/m2</option>
                  </optgroup>
                </select>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <input 
                  type="checkbox" 
                  id="basement" 
                  checked={hasBasement}
                  onChange={(e) => setHasBasement(e.target.checked)}
                  className="w-5 h-5 accent-gold cursor-pointer"
                />
                <label htmlFor="basement" className="text-sm font-bold text-gray-700 cursor-pointer select-none">Công trình có tầng hầm (+150%)</label>
              </div>
            </div>
          </div>

          {/* RIGHT: Results Display */}
          <div className="lg:w-7/12 flex flex-col gap-6">
            <div className="bg-[#111111] rounded-[2rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-white/5">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V9h-2V7h4v10z"/></svg>
              </div>

              <h3 className="text-xl font-bold mb-10 flex items-center gap-3 text-gold">
                <span className="w-8 h-8 bg-gold text-white rounded-full flex items-center justify-center text-sm">2</span>
                Kết quả dự toán
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12 mb-12">
                <div className="border-b border-white/10 pb-4">
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Diện tích móng</div>
                  <div className="text-2xl font-black">{results.foundationArea.toFixed(1)} <span className="text-sm font-normal text-gray-400">m²</span></div>
                </div>
                <div className="border-b border-white/10 pb-4">
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Diện tích các tầng</div>
                  <div className="text-2xl font-black">{results.floorsArea.toFixed(1)} <span className="text-sm font-normal text-gray-400">m²</span></div>
                </div>
                <div className="border-b border-white/10 pb-4">
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Diện tích mái</div>
                  <div className="text-2xl font-black">{results.roofArea.toFixed(1)} <span className="text-sm font-normal text-gray-400">m²</span></div>
                </div>
                {hasBasement && (
                  <div className="border-b border-white/10 pb-4">
                    <div className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Diện tích tầng hầm</div>
                    <div className="text-2xl font-black">{results.basementArea.toFixed(1)} <span className="text-sm font-normal text-gray-400">m²</span></div>
                  </div>
                )}
                <div className="md:col-span-2 pt-4">
                  <div className="text-gold text-xs font-bold uppercase tracking-widest mb-1">Tổng diện tích quy đổi</div>
                  <div className="text-4xl font-black text-white">{results.totalArea.toFixed(1)} <span className="text-lg font-normal text-gray-500">m² xây dựng</span></div>
                </div>
              </div>

              <div className="bg-gold/10 border border-gold/20 rounded-3xl p-8 relative">
                <div className="text-gold text-sm font-bold uppercase tracking-widest mb-2">Tổng chi phí dự kiến</div>
                <div className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  {formatCurrency(results.totalPrice)}
                </div>
                <div className="mt-4 flex items-center gap-2 text-gold/60 text-[10px] font-bold uppercase tracking-tighter">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Giá đã bao gồm vật tư & nhân công
                </div>
              </div>

              <p className="mt-8 text-xs text-gray-500 italic leading-relaxed text-center">
                * Lưu ý: Con số này là ước tính tham khảo dựa trên diện tích quy đổi chuẩn ngành xây dựng. <br className="hidden md:block"/> Vui lòng liên hệ Lâm Thịnh Phát để có bảng báo giá chi tiết từng hạng mục vật tư.
              </p>
            </div>

            <button className="w-full gold-gradient text-white py-6 rounded-3xl font-black text-lg shadow-xl shadow-gold/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
              NHẬN BÁO GIÁ CHI TIẾT QUA ZALO
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
            </button>
          </div>
        </div>

      </div>
      
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-gray-100/50 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default ConstructionCalculator;
