import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";

type ConsultCardVariant = "service" | "form";

interface ConsultCardProps {
  onConsultClick?: () => void;
}

export function ConsultCard({ onConsultClick }: ConsultCardProps) {
  const [variant, setVariant] = useState<ConsultCardVariant>("service");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const services = [
    "세무기장 및 신고대리",
    "재산세 (양도·상속·증여)",
    "부가가치세 신고",
    "종합소득세 신고",
    "기타 세무상담"
  ];

  const toggleService = (service: string) => {
    setSelectedServices(prev => 
      prev.includes(service) 
        ? prev.filter(s => s !== service)
        : [...prev, service]
    );
  };

  const handleSubmit = () => {
    if (formData.name && formData.phone) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", phone: "" });
        setVariant("service");
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-[20px] shadow-subtle-lg p-8 border border-line">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-16 h-16 rounded-full sunkyung-gradient flex items-center justify-center mb-4">
            <Check className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            신청이 완료되었습니다!
          </h3>
          <p className="text-muted" style={{ fontSize: '0.9375rem' }}>
            담당 세무사가 확인 후 곧 연락드리겠습니다.
          </p>
        </div>
      </div>
    );
  }

  if (variant === "service") {
    return (
      <div className="bg-white rounded-[20px] shadow-subtle-lg p-6 border border-line max-w-md">
        <div className="inline-block sunkyung-gradient text-white px-3 py-1 rounded-full mb-3" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
          무료 상담
        </div>
        
        <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '1.375rem', fontWeight: 800 }}>
          절세금액 무료 진단
        </h3>
        
        <p className="text-[#475569] mb-5" style={{ fontSize: '0.875rem' }}>
          업종별 전문 세무사가<br className="lg:hidden" />
          최적의 절세 전략을 제안합니다
        </p>

        <div className="space-y-2.5 mb-6">
          {services.map((service, index) => {
            const isSelected = selectedServices.includes(service);
            return (
              <button
                key={index}
                onClick={() => toggleService(service)}
                className={`w-full flex items-center gap-3 p-3 rounded-[12px] transition-all duration-200 ${
                  isSelected 
                    ? 'bg-blue-50 border-2 border-[#2563EB]' 
                    : 'bg-[#F8FAFC] border-2 border-transparent hover:border-[#2563EB]/30'
                }`}
              >
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
                  isSelected ? 'bg-[#2563EB]' : 'bg-white border-2 border-[#E5E7EB]'
                }`}>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={`transition-colors ${
                  isSelected ? 'text-[#2563EB]' : 'text-[#0F172A]'
                }`} style={{ fontSize: '0.875rem', fontWeight: isSelected ? 700 : 500 }}>
                  {service}
                </span>
              </button>
            );
          })}
        </div>

        <Button
          onClick={onConsultClick || (() => setVariant("form"))}
          className="w-full bg-[#2563EB] hover:bg-[#1e40af] text-white h-12 rounded-[16px]"
        >
          <span style={{ fontSize: '0.9375rem', fontWeight: 700 }}>상담하기</span>
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] shadow-subtle-lg p-6 border border-line max-w-md">
      <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '1.375rem', fontWeight: 800 }}>
        상담 신청하기
      </h3>
      
      <p className="text-muted mb-5" style={{ fontSize: '0.875rem' }}>
        정보를 입력하시면 빠르게 연락드리겠습니다
      </p>

      <div className="space-y-3.5">
        <div>
          <label className="block text-[#0F172A] mb-2" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
            성명
          </label>
          <Input
            placeholder="이름을 입력해주세요"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-11 rounded-[12px]"
          />
        </div>

        <div>
          <label className="block text-[#0F172A] mb-2" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
            휴대전화
          </label>
          <Input
            placeholder="010-0000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="h-11 rounded-[12px]"
          />
        </div>

        {selectedServices.length > 0 && (
          <div className="bg-blue-50 p-3 rounded-[12px] border border-[#2563EB]/20">
            <p className="text-xs text-[#2563EB] mb-2" style={{ fontWeight: 600 }}>선택한 상담 분야:</p>
            <div className="flex flex-wrap gap-1.5">
              {selectedServices.map((service, idx) => (
                <span key={idx} className="text-xs bg-white text-[#2563EB] px-2 py-1 rounded-full" style={{ fontWeight: 600 }}>
                  {service}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-[#F8FAFC] p-3 rounded-[12px]">
          <p className="text-xs text-muted">
            • 평일 09:00 ~ 18:00 상담 가능<br />
            • 평균 응답 시간: 30분 이내<br />
            • 개인정보는 상담 목적으로만 사용됩니다
          </p>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!formData.name || !formData.phone}
          className="w-full bg-[#2563EB] hover:bg-[#1e40af] text-white h-12 rounded-[16px] disabled:opacity-50"
        >
          <span style={{ fontSize: '0.9375rem', fontWeight: 700 }}>신청 완료</span>
        </Button>

        <button
          onClick={() => setVariant("service")}
          className="w-full text-muted hover:text-[#2563EB] transition-colors"
          style={{ fontSize: '0.8125rem', fontWeight: 600 }}
        >
          이전으로
        </button>
      </div>
    </div>
  );
}
