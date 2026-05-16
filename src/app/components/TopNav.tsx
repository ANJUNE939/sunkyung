import { Phone } from "lucide-react";
import { Button } from "./ui/button";
import { SunkyungLogo } from "./SunkyungLogo";

export function TopNav({ onConsultClick }: { onConsultClick: () => void }) {
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // If you want a full page reload instead, use: window.location.reload()
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <a 
              href="/" 
              onClick={handleLogoClick}
              className="flex items-center hover:opacity-90 transition-opacity cursor-pointer"
            >
              <SunkyungLogo width={180} className="hidden md:block" />
              <SunkyungLogo width={140} className="md:hidden" />
            </a>
          </div>

          {/* Center Menu - Desktop */}
          <div className="hidden xl:flex items-center gap-8">
            <a href="#services" className="text-[#0F172A] hover:text-[#2563EB] transition-colors" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              세무 서비스
            </a>
            <a href="#team" className="text-[#0F172A] hover:text-[#2563EB] transition-colors" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              전문가 소개
            </a>
            <a href="#proof" className="text-[#0F172A] hover:text-[#2563EB] transition-colors" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              고객후기
            </a>
            <a href="#cases" className="text-[#0F172A] hover:text-[#2563EB] transition-colors" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              업무사례
            </a>
            <a href="#blog" className="text-[#0F172A] hover:text-[#2563EB] transition-colors" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
              칼럼
            </a>
          </div>

          {/* Phone CTA */}
          <Button 
            onClick={() => window.location.href = 'tel:031-825-4221'}
            className="bg-[#2563EB] hover:bg-[#1e40af] text-white shadow-subtle rounded-[16px] px-6 h-12"
          >
            <Phone className="w-4 h-4 mr-2" />
            <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>대표전화</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}
