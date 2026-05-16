import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface PricingCardProps {
  type: "individual" | "corporate";
  price: string;
  features: string[];
  onConsultClick: () => void;
}

export function PricingCard({ type, price, features, onConsultClick }: PricingCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative p-8 rounded-[20px] border-2 transition-all duration-300 flex flex-col ${
        isHovered
          ? 'border-[#2563EB] shadow-subtle-lg scale-[1.02]'
          : 'border-line shadow-subtle'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="inline-block sunkyung-gradient text-white px-4 py-1.5 rounded-full mb-4 self-start" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
        {type === "individual" ? "개인사업자" : "법인사업자"}
      </div>

      <div className="mb-6">
        <div className="flex items-baseline gap-2">
          <span className="text-[#0F172A]" style={{ fontSize: '3rem', fontWeight: 700, lineHeight: '1.2' }}>
            {price}
          </span>
          <span className="text-muted" style={{ fontSize: '1.0625rem' }}>
            / 월
          </span>
        </div>
        <p className="text-muted mt-2" style={{ fontSize: '0.875rem' }}>
          부가세 별도 · 증빙량 및 난도에 따라 변동
        </p>
      </div>

      <div className="space-y-3 mb-8 flex-grow">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-[#2563EB]" />
            </div>
            <span className="text-[#0F172A]" style={{ fontSize: '0.9375rem' }}>
              {feature}
            </span>
          </div>
        ))}
      </div>

      <Button
        onClick={onConsultClick}
        className="w-full bg-[#2563EB] hover:bg-[#1e40af] text-white h-14 rounded-[16px] mt-auto"
      >
        <span style={{ fontSize: '1.0625rem', fontWeight: 600 }}>상담 신청하기</span>
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
}
