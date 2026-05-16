import { Phone, MessageCircle } from "lucide-react";
import { useState } from "react";

export function FloatingActionButtons() {
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col gap-3 lg:hidden">
      {/* 카카오톡 버튼 - 모바일에서는 숨김 */}
      <div className="hidden relative group">
        <button
          onClick={() => window.open('https://pf.kakao.com', '_blank')}
          onMouseEnter={() => setHoveredButton('kakao')}
          onMouseLeave={() => setHoveredButton(null)}
          className="w-16 h-16 rounded-full bg-[#FEE500] hover:bg-[#FFEB3B] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 group relative"
        >
          <MessageCircle className="w-8 h-8 text-[#3C1E1E]" strokeWidth={2} />
          
          {/* Tooltip */}
          {hoveredButton === 'kakao' && (
            <div className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow-lg animate-in fade-in slide-in-from-right-2 duration-200">
              카카오톡 상담
              <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-[#0F172A] rotate-45" />
            </div>
          )}
        </button>
        
        {/* Pulse effect */}
        <div className="absolute inset-0 rounded-full bg-[#FEE500] opacity-0 group-hover:opacity-20 animate-ping" />
      </div>

      {/* 전화 버튼 - 모바일만 */}
      <div className="relative group">
        <a
          href="tel:031-825-4221"
          onMouseEnter={() => setHoveredButton('phone')}
          onMouseLeave={() => setHoveredButton(null)}
          className="w-16 h-16 rounded-full bg-[#2563EB] hover:bg-[#1e40af] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center active:scale-95 group relative"
        >
          <Phone className="w-7 h-7 text-white" strokeWidth={2.5} />
          
          {/* Tooltip - PC only */}
          {hoveredButton === 'phone' && (
            <div className="hidden lg:block absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0F172A] text-white px-4 py-2 rounded-lg shadow-lg animate-in fade-in slide-in-from-right-2 duration-200">
              전화 상담
              <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-[#0F172A] rotate-45" />
            </div>
          )}
        </a>
        
        {/* Pulse effect */}
        <div className="absolute inset-0 rounded-full bg-[#2563EB] opacity-0 group-hover:opacity-20 animate-ping pointer-events-none" />
      </div>
    </div>
  );
}
