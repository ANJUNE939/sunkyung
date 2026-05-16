import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Check } from "lucide-react";

interface StickyConsultBarProps {
  onConsultClick?: () => void;
}

export function StickyConsultBar({ onConsultClick }: StickyConsultBarProps) {
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    phone: "",
    agreed: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (formData.category && formData.name && formData.phone && formData.agreed) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ category: "", name: "", phone: "", agreed: false });
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-line lg:hidden">
        <div className="max-w-[1440px] mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2 text-[#2563EB]">
            <Check className="w-5 h-5" />
            <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
              상담 신청이 접수되었습니다!
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-line shadow-subtle-lg lg:hidden">
      <div className="max-w-[1440px] mx-auto px-4 py-3">
        <Button
          onClick={onConsultClick}
          className="w-full bg-[#2563EB] hover:bg-[#1e40af] text-white h-14 rounded-[12px]"
        >
          <span style={{ fontSize: '1.0625rem', fontWeight: 600 }}>상담 신청하기</span>
        </Button>
      </div>
    </div>
  );
}
