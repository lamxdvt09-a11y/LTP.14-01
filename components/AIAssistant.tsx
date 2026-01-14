
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

type DesignOption = {
  id: number;
  url: string;
  prompt: string;
};

const AIAssistant: React.FC = () => {
  // Input States
  const [image, setImage] = useState<string | null>(null);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [budget, setBudget] = useState('300–600 triệu');
  const [inputText, setInputText] = useState('');

  // UI Flow States
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<DesignOption[]>([]);
  const [selectedOption, setSelectedOption] = useState<DesignOption | null>(null);
  const [refinedImage, setRefinedImage] = useState<string | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState({ name: '', phone: '', email: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Thêm tính năng dán ảnh (Paste)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            const reader = new FileReader();
            reader.onloadend = () => {
              const base64String = reader.result as string;
              setImage(base64String);
              // Reset process when new image pasted
              setOptions([]);
              setSelectedOption(null);
              setRefinedImage(null);
              setShowLeadForm(false);
            };
            reader.readAsDataURL(blob);
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  const styles = [
    { name: 'Hiện đại', id: 'modern' },
    { name: 'Tối giản', id: 'minimalist' },
    { name: 'Japandi', id: 'japandi' },
    { name: 'Scandinavian', id: 'scandinavian' },
    { name: 'Luxury', id: 'luxury' },
    { name: 'Indochine', id: 'indochine' }
  ];

  const budgets = [
    'Dưới 300 triệu',
    '300–600 triệu',
    '600 triệu – 1 tỷ',
    'Trên 1 tỷ'
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        // Reset process when new image uploaded
        setOptions([]);
        setSelectedOption(null);
        setRefinedImage(null);
        setShowLeadForm(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleStyle = (styleName: string) => {
    setSelectedStyles(prev => 
      prev.includes(styleName) ? prev.filter(s => s !== styleName) : [...prev, styleName]
    );
  };

  const generateDesigns = async () => {
    if (!image || selectedStyles.length === 0) {
      alert("Vui lòng tải hoặc dán ảnh và chọn ít nhất một phong cách.");
      return;
    }
    
    setLoading(true);
    setOptions([]);
    setSelectedOption(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = image.split(',')[1];
      
      const newOptions: DesignOption[] = [];
      
      for (let i = 1; i <= 3; i++) {
        const styleText = selectedStyles.join(", ");
        const prompt = `Bạn là chuyên gia thiết kế nội thất của Lâm Thịnh Phát. 
        Dựa trên ảnh hiện trạng phòng đính kèm, hãy tạo một thiết kế nội thất mới.
        Yêu cầu:
        - Phong cách: ${styleText} (Biến thể phương án ${i})
        - Ngân sách ước tính: ${budget}
        - Giữ nguyên cấu trúc tường, trần, sàn và vị trí cửa sổ của phòng gốc.
        - Thay thế toàn bộ đồ nội thất, màu sắc và ánh sáng sang trọng hơn.
        - Đây là phương án ${i}/3. Hãy làm nó thật khác biệt và đẳng cấp.`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [
              { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
              { text: prompt }
            ]
          }
        });

        const part = response.candidates[0].content.parts.find(p => p.inlineData);
        if (part?.inlineData) {
          newOptions.push({
            id: i,
            url: `data:image/png;base64,${part.inlineData.data}`,
            prompt: prompt
          });
        }
      }

      setOptions(newOptions);
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi tạo thiết kế. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!selectedOption) return;
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = selectedOption.url.split(',')[1];
      
      const prompt = `Dựa trên thiết kế nội thất này, hãy thực hiện thay đổi sau: ${instruction}. 
      Giữ nguyên các thành phần khác của căn phòng, chỉ tinh chỉnh theo yêu cầu của khách hàng.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
            { text: prompt }
          ]
        }
      });

      const part = response.candidates[0].content.parts.find(p => p.inlineData);
      if (part?.inlineData) {
        setRefinedImage(`data:image/png;base64,${part.inlineData.data}`);
        setShowLeadForm(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const submitLead = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      alert("Cảm ơn quý khách! Chuyên gia của Lâm Thịnh Phát sẽ liên hệ tư vấn trong vòng 24h.");
    }, 500);
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="ai-interior-studio">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-bold tracking-widest uppercase mb-4">
            AI Interior Designer
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            Thiết Kế Nội Thất Bằng <span className="text-gold">AI</span> – Chuẩn Nhà Việt
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Tải ảnh phòng – Chọn phong cách – Nhận ngay 3 phương án thiết kế chuyên nghiệp được cá nhân hóa cho không gian của bạn.
          </p>
        </div>

        {/* Main Interface Grid */}
        <div className="bg-[#111111] rounded-[3rem] shadow-2xl overflow-hidden border border-white/10 flex flex-col lg:flex-row min-h-[850px]">
          
          {/* LEFT PANEL: Inputs */}
          <div className="lg:w-1/3 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col gap-8 bg-[#161616]">
            
            {/* 1. Upload/Paste Area */}
            <div>
              <label className="text-gold text-xs font-bold uppercase tracking-widest mb-4 block">1. Tải ảnh hoặc Dán ảnh (Ctrl + V)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative cursor-pointer group h-56 rounded-3xl border-2 border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center transition-all hover:border-gold/50 hover:bg-white/10 overflow-hidden shadow-inner"
              >
                {image ? (
                  <img src={image} alt="Original Room" className="h-full w-full object-cover" />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center text-gray-500 group-hover:text-gold mb-4 mx-auto transition-colors">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                    </div>
                    <p className="text-gray-400 font-medium">Bấm tải lên hoặc Dán ảnh</p>
                    <p className="text-gray-600 text-[10px] mt-2 uppercase tracking-tighter">Hỗ trợ Clipboard (Ctrl+V)</p>
                  </div>
                )}
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
              </div>
            </div>

            {/* 2. Style Selection */}
            <div>
              <label className="text-gold text-xs font-bold uppercase tracking-widest mb-4 block">2. Chọn phong cách (Có thể chọn nhiều)</label>
              <div className="grid grid-cols-2 gap-2">
                {styles.map(s => (
                  <button
                    key={s.id}
                    onClick={() => toggleStyle(s.name)}
                    className={`text-sm py-2.5 px-3 rounded-xl border transition-all text-left flex items-center justify-between ${
                      selectedStyles.includes(s.name) 
                      ? 'bg-gold border-gold text-white font-bold' 
                      : 'bg-white/5 border-white/5 text-gray-400 hover:border-gold/30'
                    }`}
                  >
                    {s.name}
                    {selectedStyles.includes(s.name) && (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Budget */}
            <div>
              <label className="text-gold text-xs font-bold uppercase tracking-widest mb-4 block">3. Ngân sách dự kiến</label>
              <select 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white text-sm outline-none focus:border-gold transition-all appearance-none cursor-pointer"
              >
                {budgets.map(b => <option key={b} value={b} className="bg-[#161616]">{b}</option>)}
              </select>
            </div>

            {/* 4. CTA */}
            <button
              onClick={generateDesigns}
              disabled={loading || !image || selectedStyles.length === 0}
              className={`w-full gold-gradient py-5 rounded-2xl font-black text-white text-lg shadow-xl shadow-gold/20 flex items-center justify-center gap-3 transition-all active:scale-95 ${loading || !image || selectedStyles.length === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:brightness-110'}`}
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ĐANG KIẾN TẠO...
                </div>
              ) : (
                <>TẠO THIẾT KẾ MIỄN PHÍ</>
              )}
            </button>
          </div>

          {/* RIGHT PANEL: Results Area */}
          <div className="lg:w-2/3 p-8 md:p-12 flex flex-col bg-[#0d0d0d]">
            
            {/* Phase 1: Generated Options */}
            {!selectedOption && !refinedImage && (
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-white font-bold text-xl uppercase tracking-wider">PHƯƠNG ÁN ĐỀ XUẤT</h3>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Lâm Thịnh Phát Architect AI v3.5</div>
                </div>

                {options.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-grow">
                    {options.map((opt) => (
                      <div 
                        key={opt.id} 
                        className="group relative cursor-pointer rounded-3xl overflow-hidden border-2 border-transparent hover:border-gold transition-all"
                        onClick={() => setSelectedOption(opt)}
                      >
                        <img src={opt.url} alt={`Option ${opt.id}`} className="w-full h-full object-cover aspect-[3/4]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 opacity-90 group-hover:opacity-100 transition-opacity">
                          <span className="text-gold font-bold text-xs uppercase tracking-tighter mb-1">Phương án {opt.id}</span>
                          <button className="bg-gold text-white text-[10px] font-bold py-2 px-4 rounded-full w-fit opacity-0 group-hover:opacity-100 transition-opacity">
                            CHỌN THIẾT KẾ NÀY
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex-grow flex flex-col items-center justify-center text-center text-gray-600 border-2 border-dashed border-white/5 rounded-[2rem]">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-6">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.673.337a4 4 0 01-2.574.344l-3.347-.67a2 2 0 01-1.565-1.565l-.67-3.347a4 4 0 01.344-2.574l.337-.673a6 6 0 00.517-3.86l-.477-2.387a2 2 0 00-.547-1.022L7.428 2z"></path>
                      </svg>
                    </div>
                    <p className="text-xl font-medium italic mb-2 text-gray-500">Đang chờ ý tưởng của bạn</p>
                    <p className="max-w-xs text-sm">Vui lòng tải ảnh và chọn phong cách ở cột bên trái để bắt đầu thiết kế.</p>
                  </div>
                )}
              </div>
            )}

            {/* Phase 2: Refinement & Lead Form */}
            {(selectedOption || refinedImage) && (
              <div className="flex flex-col h-full gap-8">
                <div className="flex items-center justify-between">
                  <button 
                    onClick={() => { setSelectedOption(null); setRefinedImage(null); setShowLeadForm(false); }}
                    className="text-gray-400 hover:text-gold flex items-center gap-2 text-sm font-bold transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                    QUAY LẠI CÁC PHƯƠNG ÁN
                  </button>
                  <div className="text-gold font-bold text-sm tracking-widest uppercase">TINH CHỈNH THIẾT KẾ</div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 flex-grow">
                  {/* Image Display */}
                  <div className="lg:w-3/5">
                    <div className="rounded-[2rem] overflow-hidden border border-gold/30 shadow-2xl relative group h-full flex items-center bg-black/40">
                      <img 
                        src={refinedImage || selectedOption?.url} 
                        alt="Selected Design" 
                        className="w-full h-auto object-contain max-h-[600px]" 
                      />
                      <div className="absolute top-4 left-4 bg-gold/80 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full font-bold shadow-lg">
                        {refinedImage ? 'ĐÃ TINH CHỈNH' : `PHƯƠNG ÁN ${selectedOption?.id}`}
                      </div>
                    </div>
                  </div>

                  {/* Editing & Lead Capture Controls */}
                  <div className="lg:w-2/5 flex flex-col gap-6">
                    {!showLeadForm ? (
                      <div className="bg-white/5 rounded-3xl p-6 border border-white/5 space-y-6">
                        <h4 className="text-white font-bold text-lg">Tùy chỉnh thiết kế</h4>
                        <div className="space-y-3">
                          {[
                            { label: 'Thay đổi bảng màu (Trầm hơn)', prompt: 'Thay đổi bảng màu sang tông trầm tối, sang trọng hơn' },
                            { label: 'Đổi vật liệu sàn (Gỗ tự nhiên)', prompt: 'Thay đổi sàn nhà thành sàn gỗ tự nhiên màu nâu sáng' },
                            { label: 'Thêm đèn trang trí', prompt: 'Thêm đèn chùm pha lê hiện đại và đèn hắt trần ấm áp' },
                            { label: 'Thay đổi kiểu sofa', prompt: 'Đổi bộ sofa hiện tại sang kiểu sofa vải nỉ cao cấp màu kem' }
                          ].map((item, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleRefine(item.prompt)}
                              className="w-full text-left p-3 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-400 hover:bg-gold/10 hover:border-gold/30 hover:text-white transition-all font-medium"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                        <div className="relative">
                          <textarea 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Nhập yêu cầu tùy chỉnh khác..."
                            className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-xs text-white outline-none focus:border-gold h-24 resize-none"
                          />
                          <button 
                            onClick={() => handleRefine(inputText)}
                            className="absolute bottom-3 right-3 bg-gold text-white p-2 rounded-lg hover:scale-105 active:scale-95 transition-all shadow-lg"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                          </button>
                        </div>
                        <button 
                          onClick={() => setShowLeadForm(true)}
                          className="w-full bg-white/10 hover:bg-gold hover:text-white text-gold font-bold py-3 rounded-2xl transition-all border border-gold/30 shadow-lg"
                        >
                          CHỐT PHƯƠNG ÁN NÀY
                        </button>
                      </div>
                    ) : (
                      <div className="bg-gold/5 rounded-3xl p-6 border border-gold/20 flex flex-col h-full animate-fade-in">
                        {isSubmitted ? (
                          <div className="flex-grow flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-gold/20">
                              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <h4 className="text-white font-bold text-xl mb-2">Đã nhận yêu cầu!</h4>
                            <p className="text-gray-400 text-sm">Chúng tôi sẽ gửi file thiết kế chất lượng cao qua email của bạn sớm nhất.</p>
                          </div>
                        ) : (
                          <>
                            <h4 className="text-gold font-bold text-xl mb-2 italic">NHẬN FILE THIẾT KẾ</h4>
                            <p className="text-gray-400 text-xs mb-6 font-medium">Để lại thông tin để kiến trúc sư Lâm Thịnh Phát gửi file 4K và tư vấn kỹ thuật miễn phí.</p>
                            <form onSubmit={submitLead} className="space-y-4">
                              <input 
                                type="text" 
                                required 
                                placeholder="Họ và tên của bạn" 
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white outline-none focus:border-gold"
                                value={leadData.name}
                                onChange={e => setLeadData({...leadData, name: e.target.value})}
                              />
                              <input 
                                type="tel" 
                                required 
                                placeholder="Số điện thoại" 
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white outline-none focus:border-gold"
                                value={leadData.phone}
                                onChange={e => setLeadData({...leadData, phone: e.target.value})}
                              />
                              <input 
                                type="email" 
                                required 
                                placeholder="Địa chỉ Email" 
                                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white outline-none focus:border-gold"
                                value={leadData.email}
                                onChange={e => setLeadData({...leadData, email: e.target.value})}
                              />
                              <button 
                                type="submit" 
                                className="w-full gold-gradient text-white py-4 rounded-xl font-bold text-sm shadow-lg hover:brightness-110 active:scale-95 transition-all uppercase tracking-widest"
                              >
                                NHẬN TƯ VẤN & FILE 4K
                              </button>
                            </form>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Floating AI Status Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-gray-400 text-xs font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Tư vấn nhà Việt 24/7
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gold rounded-full"></span>
            Phù hợp ngân sách thực tế
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            AI kết hợp KTS chuyên nghiệp
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
