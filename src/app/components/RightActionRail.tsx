import { Phone, MessageCircle, FileText, Send } from "lucide-react";
import { useState } from "react";

export function RightActionRail({ onConsultClick }: { onConsultClick: () => void }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const actions = [
    { icon: Send, label: "상담신청", onClick: onConsultClick },
    { icon: MessageCircle, label: "카카오톡", onClick: () => window.open('https://pf.kakao.com', '_blank') },
    { icon: FileText, label: "네이버 블로그", onClick: () => window.open('https://blog.naver.com/cpta_choi', '_blank') },
    { icon: Phone, label: "전화하기", onClick: () => window.location.href = 'tel:031-825-4221' },
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3">
      {actions.map((action, index) => {
        const Icon = action.icon;
        return (
          <button
            key={index}
            onClick={action.onClick}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative"
          >
            <div className="w-14 h-14 rounded-[16px] bg-white shadow-subtle hover:shadow-subtle-lg transition-all duration-300 flex items-center justify-center border border-line hover:border-[#2563EB]">
              <Icon className="w-6 h-6 text-[#0F172A] group-hover:text-[#2563EB] transition-colors" />
            </div>
            {hoveredIndex === index && (
              <div className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-[#0F172A] text-white px-3 py-2 rounded-lg text-sm animate-in fade-in slide-in-from-right-2 duration-200">
                {action.label}
                <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-[#0F172A] rotate-45" />
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
