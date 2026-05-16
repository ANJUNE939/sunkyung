import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface ServiceCardProps {
  title: string;
  description: string;
  points: string[];
  image: string;
  onConsultClick: () => void;
}

export function ServiceCard({ title, description, points, image, onConsultClick }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative h-[380px] rounded-[20px] overflow-hidden cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}
        style={{ backgroundImage: `url('${image}')` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/70 to-[#0F172A]/40" />

      {/* Content */}
      <div className="relative h-full p-8 flex flex-col justify-end">
        <div className={`transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <div className="space-y-3 mb-6">
            {points.map((point, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#5FD4BF] to-[#4A8FD9] mt-1.5 flex-shrink-0 shadow-lg shadow-[#5FD4BF]/50" />
                <span className="text-white" style={{ fontSize: '0.9375rem', fontWeight: 500, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        <h3 className="text-white mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
          {title.includes('(') ? (
            <>
              {title.substring(0, title.indexOf('('))}
              <span style={{ fontSize: '1.125rem', fontWeight: 600 }}>{title.substring(title.indexOf('('))}</span>
            </>
          ) : title}
        </h3>
        
        <p className="text-white/70 mb-4" style={{ fontSize: '0.9375rem' }}>
          {description}
        </p>

        <Button
          onClick={onConsultClick}
          className={`w-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white hover:text-[#0F172A] h-12 rounded-[16px] transition-all duration-300 ${
            isHovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-80'
          }`}
        >
          <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>상담 신청하기</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
