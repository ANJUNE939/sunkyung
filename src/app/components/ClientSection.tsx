import { Star, Quote } from "lucide-react";

const partnerLogos = [
  { name: "한국식품", industry: "요식업" },
  { name: "스마트테크", industry: "IT" },
  { name: "서울부동산", industry: "부동산" },
  { name: "글로벌무역", industry: "수출입" },
  { name: "메디케어", industry: "의료" },
  { name: "에듀플러스", industry: "교육" },
  { name: "비즈솔루션", industry: "컨설팅" },
  { name: "크리에이티브", industry: "미디어" }
];

const partnerLogos2 = [
  { name: "프렌차이즈코", industry: "외식" },
  { name: "디지털마케팅", industry: "광고" },
  { name: "헬스케어", industry: "건강" },
  { name: "이커머스랩", industry: "온라인" },
  { name: "패션그룹", industry: "유통" },
  { name: "건설파트너스", industry: "건설" },
  { name: "뷰티코스메틱", industry: "화장품" },
  { name: "모빌리티", industry: "운송" }
];

const testimonials = [
  {
    name: "김철수 대표",
    company: "프랜차이즈 A",
    text: "3개 점포를 운영하면서 세무 관리가 복잡했는데, 선경세무법인 덕분에 통합 관리가 가능해졌습니다. 연간 2천만원 이상 절세했어요.",
    rating: 5
  },
  {
    name: "이영희 원장",
    company: "○○ 학원",
    text: "강사비 처리와 인건비 최적화로 운영비를 크게 줄일 수 있었습니다. 항상 빠르고 정확한 답변에 감사드립니다.",
    rating: 5
  },
  {
    name: "박민수 크리에이터",
    company: "유튜버",
    text: "해외 수익 신고가 걱정이었는데, 전문적으로 처리해주셔서 안심하고 콘텐츠 제작에만 집중할 수 있게 되었습니다.",
    rating: 5
  }
];

export function ClientSection() {
  return (
    <div>
      {/* Testimonials */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-[20px] border border-line p-6 hover:shadow-subtle-lg transition-shadow"
          >
            <Quote className="w-8 h-8 text-[#48B19E] mb-4" />
            
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#E5B15A] text-[#E5B15A]" />
              ))}
            </div>

            <p className="text-[#0F172A] mb-4" style={{ fontSize: '0.9375rem', lineHeight: '1.6' }}>
              "{testimonial.text}"
            </p>

            <div className="pt-4 border-t border-line">
              <p className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                {testimonial.name}
              </p>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>
                {testimonial.company}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Logo Grid - Placeholder */}
      <div className="relative bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/30 rounded-[20px] p-8 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#48B19E]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#2F6CA9]/5 to-transparent rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <h4 className="text-[#0F172A] text-center mb-8" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            <span className="sunkyung-gradient-text">4,000+</span> 비즈니스 파트너
          </h4>
          
          {/* Scrolling logos container */}
          <div className="relative overflow-hidden mb-6">
            {/* Gradient fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />
            
            {/* First row - moves left to right */}
            <div className="flex gap-6 mb-6 animate-scroll-right">
              {[...partnerLogos, ...partnerLogos].map((partner, index) => (
                <div
                  key={`row1-${index}`}
                  className="group flex-shrink-0 w-40 h-20 bg-white rounded-[16px] border border-line flex items-center justify-center hover:shadow-subtle-lg hover:border-[#2563EB]/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-center px-4">
                    <div className="text-[#0F172A] group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                      {partner.name}
                    </div>
                    <div className="text-muted text-xs mt-1 group-hover:text-[#2563EB]/70 transition-colors">
                      {partner.industry}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Second row - moves right to left */}
            <div className="flex gap-6 animate-scroll-left">
              {[...partnerLogos2, ...partnerLogos2].map((partner, index) => (
                <div
                  key={`row2-${index}`}
                  className="group flex-shrink-0 w-40 h-20 bg-white rounded-[16px] border border-line flex items-center justify-center hover:shadow-subtle-lg hover:border-[#2563EB]/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="text-center px-4">
                    <div className="text-[#0F172A] group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                      {partner.name}
                    </div>
                    <div className="text-muted text-xs mt-1 group-hover:text-[#2563EB]/70 transition-colors">
                      {partner.industry}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <p className="text-center text-muted text-xs mt-6 flex items-center justify-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full sunkyung-gradient" />
            실제 고객사 로고는 사전 동의 후 게재됩니다
          </p>
        </div>
      </div>
    </div>
  );
}
