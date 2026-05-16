import { useState } from "react";
import { Badge } from "./ui/badge";
import { TrendingDown } from "lucide-react";

interface CaseCardProps {
  tags: string[];
  title: string;
  summary: string;
  service: string;
  savings: string;
}

export function CaseCard({ tags, title, summary, service, savings }: CaseCardProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div
      className={`flex-shrink-0 bg-white rounded-[20px] border border-line p-6 transition-all duration-300 cursor-pointer flex flex-col ${
        isActive ? 'w-[300px] md:w-[420px] h-[340px] shadow-subtle-lg' : 'w-[260px] h-[280px] shadow-subtle'
      }`}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
    >
      {/* 태그들 */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, index) => (
          <Badge
            key={index}
            className="bg-white text-[#0F172A] border border-white/30 rounded-full"
            style={{ 
              fontSize: '0.875rem', 
              fontWeight: 600, 
              fontFamily: "'Noto Sans KR', 'Inter', sans-serif", 
              letterSpacing: '0.01em',
              WebkitFontSmoothing: 'antialiased',
              MozOsxFontSmoothing: 'grayscale',
              textRendering: 'optimizeLegibility'
            }}
          >
            {tag}
          </Badge>
        ))}
      </div>

      {/* 서브타이틀 - 태그 바로 아래 */}
      <span className="text-[#64748B] mb-4" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
        {service}
      </span>

      {/* 타이틀 */}
      <h4 className="text-[#0F172A] mb-4" style={{ fontSize: isActive ? '1.25rem' : '1.125rem', fontWeight: 700, lineHeight: '1.4', whiteSpace: 'pre-line' }}>
        {title}
      </h4>

      <div className="flex-grow flex flex-col justify-end">
        {/* 세부내용 - 호버 시에만 표시 */}
        <div
          className={`transition-all duration-300 overflow-hidden ${
            isActive ? 'opacity-100 max-h-32 mb-4' : 'opacity-0 max-h-0'
          }`}
        >
          <p
            className="text-[#475569]"
            style={{ fontSize: '0.9375rem', lineHeight: '1.6' }}
          >
            {summary}
          </p>
        </div>

        {/* 절세버튼 - 하단 고정 */}
        <div className="flex items-center justify-end pt-4 border-t border-line">
          <div className="flex items-center gap-2 sunkyung-gradient text-white px-4 py-2 rounded-full flex-shrink-0">
            <TrendingDown className="w-4 h-4" />
            <span style={{ fontSize: '0.875rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
              {savings}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
