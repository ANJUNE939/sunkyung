import { useState, useRef, useEffect } from "react";
import { ChevronDown, ArrowRight, Store, UtensilsCrossed, Video, GraduationCap, ShoppingCart, Smartphone, Briefcase, Factory, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

interface Category {
  id: string;
  name: string;
  emoji: string;
  icon: any;
  description: string;
  points: string[];
}

const categories: Category[] = [
  {
    id: "franchise",
    name: "프랜차이즈",
    emoji: "🏪",
    icon: Store,
    description: "다점포 운영에 최적화된 통합 세무 관리",
    points: [
      "점포별 손익 분석 및 통합 관리",
      "가맹점 부가세 및 소득세 일괄 신고",
      "확장 단계별 맞춤 절세 전략"
    ]
  },
  {
    id: "restaurant",
    name: "요식업",
    emoji: "🍽️",
    icon: UtensilsCrossed,
    description: "현금 매출이 많은 업종의 특화 절세 솔루션",
    points: [
      "카드/현금 매출 통합 관리",
      "식자재 매입 최적화 컨설팅",
      "인건비 및 4대 보험 관리"
    ]
  },
  {
    id: "creator",
    name: "유튜버·크리에이터",
    emoji: "📹",
    icon: Video,
    description: "디지털 콘텐츠 수익에 특화된 세무 서비스",
    points: [
      "플랫폼별 수익 통합 신고",
      "장비 및 제작비 경비 처리",
      "해외 수익 원천징수 대응"
    ]
  },
  {
    id: "academy",
    name: "학원",
    emoji: "📚",
    icon: GraduationCap,
    description: "교육 업종 특화 세무 및 운영 관리",
    points: [
      "강사비 및 인건비 최적화",
      "수강료 수익 관리 시스템",
      "시설 투자 절세 전략"
    ]
  },
  {
    id: "ecommerce",
    name: "전자상거래업",
    emoji: "🛒",
    icon: ShoppingCart,
    description: "온라인 판매 채널 특화 세무 관리",
    points: [
      "플랫폼별 매출 통합 관리",
      "재고자산 평가 및 관리",
      "배송비 및 광고비 처리"
    ]
  },
  {
    id: "telemarketing",
    name: "통신판매업",
    emoji: "📱",
    icon: Smartphone,
    description: "온오프라인 통합 판매 세무 솔루션",
    points: [
      "채널별 매출 구분 관리",
      "반품 및 환불 회계 처리",
      "온라인 광고비 절세 방안"
    ]
  },
  {
    id: "service",
    name: "서비스업",
    emoji: "💼",
    icon: Briefcase,
    description: "다양한 서비스 업종의 맞춤형 세무",
    points: [
      "인건비 중심 비용 구조 최적화",
      "용역 매출 관리 및 신고",
      "업종별 특화 절세 전략"
    ]
  },
  {
    id: "manufacturing",
    name: "제조·도소매",
    emoji: "🏭",
    icon: Factory,
    description: "생산 및 유통 업종 통합 세무 관리",
    points: [
      "원자재 매입 및 재고 관리",
      "제조원가 계산 및 분석",
      "도소매 마진율 최적화"
    ]
  }
];

export function CategoryAccordion() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-[#F8FAFC] to-white rounded-3xl p-8 shadow-lg border border-[#E5E7EB]">
      <div className="mb-8">
        <h3 className="text-[#0F172A] mb-3 text-[1.125rem] lg:text-[1.75rem]" style={{ fontWeight: 700 }}>
          업종별 맞춤 세무 서비스
        </h3>
        <p className="text-muted" style={{ fontSize: '1.0625rem' }}>
          귀하의 업종에 특화된 전문 세무 솔루션을 확인하세요
        </p>
      </div>

      <div className="relative">
        {/* Scroll Buttons */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F8FAFC] transition-all"
          >
            <ChevronLeft className="w-5 h-5 text-[#2563EB]" strokeWidth={2.5} />
          </button>
        )}
        
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F8FAFC] transition-all"
          >
            <ChevronRight className="w-5 h-5 text-[#2563EB]" strokeWidth={2.5} />
          </button>
        )}

        {/* Horizontal Scroll Container */}
        <div 
          ref={scrollContainerRef}
          className="overflow-x-auto scrollbar-hide pb-4 -mx-2 px-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex gap-4 min-w-max px-12">
            {categories.map((category, index) => {
              const Icon = category.icon;
              const isActive = activeId === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveId(activeId === category.id ? null : category.id)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-lg flex-shrink-0 w-[140px] ${
                    isActive
                      ? 'border-[#2563EB] bg-blue-50 shadow-lg scale-105'
                      : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/50'
                  }`}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true }}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'sunkyung-gradient' : 'bg-[#F8FAFC]'
                    }`}>
                      <Icon className={`w-7 h-7 ${isActive ? 'text-white' : 'text-[#2563EB]'}`} strokeWidth={2} />
                    </div>
                    <span
                      className={`block ${
                        isActive ? 'text-[#2563EB]' : 'text-[#0F172A]'
                      }`}
                      style={{ fontSize: '0.875rem', fontWeight: 700, lineHeight: '1.3' }}
                    >
                      {category.name}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {activeId && (
        <div className="mt-8 bg-gradient-to-br from-blue-50 to-white rounded-3xl border-2 border-[#2563EB] p-8 shadow-xl animate-in fade-in slide-in-from-left-4 duration-500">
          {(() => {
            const category = categories.find(c => c.id === activeId);
            if (!category) return null;
            
            return (
              <>
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h3 className="text-[#0F172A] mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                      {category.name}
                    </h3>
                    <p className="text-[#0F172A]" style={{ fontSize: '1.125rem', fontWeight: 400 }}>
                      {category.description}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveId(null)}
                    className="text-[#2563EB] hover:text-[#0F172A] transition-colors p-2"
                  >
                    <ChevronDown className="w-6 h-6" strokeWidth={2.5} />
                  </button>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  {category.points.map((point, index) => (
                    <div 
                      key={index} 
                      className="flex items-start gap-3 p-5 bg-white rounded-2xl border-2 border-[#2563EB]/20 shadow-sm hover:shadow-md transition-all duration-300 animate-in fade-in slide-in-from-left-2"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="w-8 h-8 rounded-full sunkyung-gradient flex items-center justify-center flex-shrink-0">
                        <span className="text-white" style={{ fontSize: '0.875rem', fontWeight: 700 }}>
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500, lineHeight: '1.5' }}>
                        {point}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button className="bg-[#2563EB] hover:bg-[#1e40af] text-white h-14 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all">
                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>업종별 상담 요청</span>
                    <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2.5} />
                  </Button>
                  <Button variant="outline" className="h-14 px-8 rounded-xl border-2 border-[#2563EB] text-[#2563EB] hover:bg-blue-50 transition-all">
                    <span style={{ fontSize: '1rem', fontWeight: 600 }}>서비스 상세 보기</span>
                  </Button>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
