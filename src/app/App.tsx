import { useRef, useState, useEffect } from "react";
import { TopNav } from "./components/TopNav";
import { RightActionRail } from "./components/RightActionRail";
import { StickyConsultBar } from "./components/StickyConsultBar";
import { FloatingActionButtons } from "./components/FloatingActionButtons";
import { ConsultCard } from "./components/ConsultCard";
import { ConsultModal } from "./components/ConsultModal";
import { CategoryAccordion } from "./components/CategoryAccordion";
import { StatsHero } from "./components/StatsHero";
import { ServiceCard } from "./components/ServiceCard";
import { PricingCard } from "./components/PricingCard";
import { ProfileCard } from "./components/ProfileCard";
import { CaseCard } from "./components/CaseCard";
import { ClientSection } from "./components/ClientSection";
import { BlogCard } from "./components/BlogCard";
import { Footer } from "./components/Footer";
import { RotatingText } from "./components/RotatingText";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Badge } from "./components/ui/badge";
import { Check, Search, ArrowRight, Phone, MessageCircle, ChevronLeft, ChevronRight } from "lucide-react";
import choiBSImage from "figma:asset/a435f568b356b096ad69cd618c8d761622d84691.png";
import kangJSImage from "figma:asset/6d01067ad74fb7d4754f0a7656b7f0e879315359.png";
import leeDYImage from "figma:asset/3b7218c476c69e3883f948724f2d220ed8cb44d0.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./components/ui/carousel";

export default function App() {
  const consultCardRef = useRef<HTMLDivElement>(null);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [serviceApi, setServiceApi] = useState<CarouselApi>();
  const [blogs, setBlogs] = useState<Array<{
    thumbnail: string;
    category: string;
    title: string;
    date: string;
    link: string;
  }>>([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  const scrollToConsult = () => {
    setConsultModalOpen(true);
  };

  // Auto-play for cases carousel
  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 2000);

    return () => clearInterval(interval);
  }, [api]);

  // Auto-play for services carousel (mobile)
  useEffect(() => {
    if (!serviceApi) {
      return;
    }

    const interval = setInterval(() => {
      serviceApi.scrollNext();
    }, 2000);

    return () => clearInterval(interval);
  }, [serviceApi]);

  // Fetch Naver Blog RSS Feed
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setBlogsLoading(true);
        const rssUrl = 'https://rss.blog.naver.com/cpta_choi.xml';
        
        // Fixed thumbnail images for blog posts
        const thumbnailImages = [
          'https://images.unsplash.com/photo-1762151662378-f40e20901824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBhY2NvdW50aW5nJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc2MjY3Nzc0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1705948734199-117ec7667630?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjb25zdWx0aW5nJTIwYWR2aXNvcnxlbnwxfHx8fDE3NjI2Nzc3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1762427354397-854a52e0ded7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRheCUyMHBsYW5uaW5nfGVufDF8fHx8MTc2MjY3Nzc0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        ];
        
        // Try multiple methods in order
        let data = null;
        let success = false;
        
        // Method 1: Try RSS2JSON without API key
        try {
          const response1 = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&count=3`);
          if (response1.ok) {
            const json = await response1.json();
            if (json.status === 'ok' && json.items && json.items.length > 0) {
              data = json;
              success = true;
            }
          }
        } catch (e) {
          console.log('RSS2JSON failed, trying alternative...');
        }
        
        // Method 2: Try corsproxy.io
        if (!success) {
          try {
            const response2 = await fetch(`https://corsproxy.io/?${encodeURIComponent(rssUrl)}`);
            if (response2.ok) {
              const text = await response2.text();
              const parser = new DOMParser();
              const xml = parser.parseFromString(text, 'text/xml');
              const items = xml.querySelectorAll('item');
              
              if (items.length > 0) {
                data = {
                  status: 'ok',
                  items: Array.from(items).slice(0, 3).map((item) => ({
                    title: item.querySelector('title')?.textContent || '',
                    link: item.querySelector('link')?.textContent || '',
                    pubDate: item.querySelector('pubDate')?.textContent || '',
                    description: item.querySelector('description')?.textContent || ''
                  }))
                };
                success = true;
              }
            }
          } catch (e) {
            console.log('corsproxy.io failed, using fallback data...');
          }
        }
        
        if (success && data && data.items && data.items.length > 0) {
          const blogPosts = data.items.map((item: any, index: number) => {
            // Use fixed thumbnail images in order
            const thumbnail = thumbnailImages[index % thumbnailImages.length];
            
            // Format date
            const date = new Date(item.pubDate);
            const formattedDate = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
            
            return {
              thumbnail,
              category: '세무 인사이트',
              title: item.title || '',
              date: formattedDate,
              link: item.link || 'https://blog.naver.com/cpta_choi'
            };
          });
          
          setBlogs(blogPosts);
        } else {
          throw new Error('All methods failed');
        }
      } catch (error) {
        console.error('Failed to fetch blog posts:', error);
        // Fallback to default blogs if all methods fail
        setBlogs([
          {
            thumbnail: "https://images.unsplash.com/photo-1762151662378-f40e20901824?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBhY2NvdW50aW5nJTIwZG9jdW1lbnRzfGVufDF8fHx8MTc2MjY3Nzc0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            category: "세무 가이드",
            title: "2025년 종합소득세 신고 준비, 지금부터 시작하세요",
            date: "2025.03.15",
            link: "https://blog.naver.com/cpta_choi"
          },
          {
            thumbnail: "https://images.unsplash.com/photo-1705948734199-117ec7667630?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBjb25zdWx0aW5nJTIwYWR2aXNvcnxlbnwxfHx8fDE3NjI2Nzc3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            category: "절세 전략",
            title: "프랜차이즈 다점포 운영, 이렇게 절세하세요",
            date: "2025.03.10",
            link: "https://blog.naver.com/cpta_choi"
          },
          {
            thumbnail: "https://images.unsplash.com/photo-1762427354397-854a52e0ded7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRheCUyMHBsYW5uaW5nfGVufDF8fHx8MTc2MjY3Nzc0NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
            category: "법인 세무",
            title: "개인사업자 vs 법인, 언제 전환해야 할까?",
            date: "2025.03.05",
            link: "https://blog.naver.com/cpta_choi"
          }
        ]);
      } finally {
        setBlogsLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  const services = [
    {
      title: "세무기장",
      description: "체계적인 장부 관리와 정확한 세무 신고",
      points: ["월 장부 정리 및 결산", "세무 신고 대행", "절세 전략 수립"],
      image: "https://images.unsplash.com/photo-1625225233840-695456021cde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2NvdW50aW5nJTIwZG9jdW1lbnRzJTIwZGVza3xlbnwxfHx8fDE3NjA1MjA3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "재산세 (양도·상속·증여)",
      description: "자산 이전 시 최적의 절세 방안 제공",
      points: ["양도소득세 절세 설계", "상속·증여세 신고", "자산평가"], //자산 평가 및 설팅"],
      image: "https://images.unsplash.com/photo-1707623988408-ab88c9981730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9wZXJ0eSUyMHRheCUyMGRvY3VtZW50c3xlbnwxfHx8fDE3NjA1MjA3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "부가가치세",
      description: "정확한 매입·매출 관리와 환급 극대화",
      points: ["분기별 부가세 신고", "매입세액 최적화", "환급액 극대화 전략"],
      image: "https://images.unsplash.com/photo-1554224155-cfa08c2a758f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZvaWNlJTIwcGFwZXJzJTIwZGVza3xlbnwxfHx8fDE3NjA1MjA3NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "종합소득세",
      description: "개인 사업자 맞춤형 절세 신고",
      points: ["5월 종합소득세 신고", "경비 항목 최적화", "세액공제 극대화"],
      image: "https://images.unsplash.com/photo-1542744173-05336fcc7ad4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXglMjBmb3JtcyUyMGNvbXB1dGVyfGVufDF8fHx8MTc2MDUyMDc2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "법인세·세무조정",
      description: "법인 사업자 전문 세무 관리",
      points: ["법인세 신고 및 조정", "결산 보고서 작성", "세무 리스크 관리"],
      image: "https://images.unsplash.com/photo-1586486855514-8c633cc6fd38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0YXglMjBkb2N1bWVudHN8ZW58MXx8fHwxNzYwNTIwNzYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "세무조사 대응",
      description: "전문적인 세무조사 대응 서비스",
      points: ["조사 준비 및 대응", "자료 정리 및 제출", "불복청구 지원"],
      image: "https://images.unsplash.com/photo-1730701878011-a423ec61c328?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpdCUyMHBhcGVycyUyMG9mZmljZXxlbnwxfHx8fDE3NjA1MjA3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "창업·법인전환",
      description: "사업 시작부터 성장까지 동반 지원",
      points: ["창업 세무 컨설팅", "법인 전환 절차", "사업자 등록 지원"],
      image: "https://images.unsplash.com/photo-1758876020490-ae178d769b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwZG9jdW1lbnRzJTIwbGFwdG9wfGVufDF8fHx8MTc2MDUyMDc2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "경리 아웃소싱",
      description: "기업 전문 경리 업무 대행 서비스",
      points: ["일상 경리 업무 대행", "급여 및 4대보험 관리", "자금 관리 지원"],
      image: "https://images.unsplash.com/photo-1705417272217-490f4511abeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29ra2VlcGluZyUyMHdvcmtzcGFjZSUyMGRlc2t8ZW58MXx8fHwxNzYwNTIwNzYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const individualFeatures = [
    "월별 세무기장 및 장부정리",
    "부가가치세 신고 (연 2회)",
    "종합소득세 신고 (연 1회)",
    "전문 세무사 1:1 상담",
    "세무 관련 무제한 문의",
    "절세 전략 수립 및 제안"
  ];

  const corporateFeatures = [
    "월별 세무기장 및 결산",
    "법인세 신고 및 세무조정",
    "부가가치세 신고 (연 4회)",
    "급여 및 4대보험 관리",
    "전문 세무사 전담 배정",
    "세무 리스크 사전 점검",
    "정기 경영 분석 리포트",
    "연중 세무 컨설팅"
  ];

  const team = [
    {
      name: "강장수",
      role: "이사",
      specialties: ["양도소득세", "상속·증여", "재산세"],
      highlights: [
        "재산팀(양도,상속,증여,자산관리 컨설)",
        "의정부 우정,고산지구 수용보상",
        "하남 광암지구 수용보상"
      ],
      image: kangJSImage,
      objectPosition: "object-[center_25%]"
    },
    {
      name: "최병선",
      role: "대표세무사",
      specialties: ["법인세", "세무조사", "M&A"],
      highlights: [
        "세무사 경력 15년 이상",
        "대기업 세무조사 대응 200건+",
        "법인 세무 전문가"
      ],
      image: choiBSImage,
      objectPosition: "object-[center_20%]"
    },
    {
      name: "이다연",
      role: "이사",
      specialties: ["프랜차이즈", "요식업", "서비스업"],
      highlights: [
        "업종별 세무 전문가",
        "소상공인 맞춤 컨설팅",
        "다점포 통합 관리 전문"
      ],
      image: leeDYImage
    }
  ];

  const cases = [
    {
      tags: ["#세무기장", "#대표사례"],
      title: "프랜차이즈 3개 점포 통합 관리",
      summary: "분산된 점포별 장부를 통합 관리하고 통합 신고를 통해 세금 절감 및 관리 효율성 향상",
      service: "세무기장 · 경리아웃소싱",
      savings: "연 2,400만원 절세"
    },
    {
      tags: ["#양도소득세", "#부동산"],
      title: "상가 건물 양도세 절세 설계",
      summary: "양도 시점 조정 및 세금 최적화를 통한 절세 전략 수립",
      service: "재산세 컨설팅",
      savings: "8,500만원 절세"
    },
    {
      tags: ["#법인전환", "#창업"],
      title: "개인 사업자 →\n법인전환 성공",
      summary: "매출 성장에 따른 최적 타이밍 법인 전환으로 세금 부담 대폭 감소",
      service: "법인전환 컨설팅",
      savings: "연 3,200만원 절세"
    },
    {
      tags: ["#종합소득세", "#크리에이터"],
      title: "유튜버 해외 수익 신고",
      summary: "다국적 플랫폼 수익 통합 신고 및 원천징수 최적화",
      service: "종합소득세 신고",
      savings: "1,800만원 절세"
    },
    {
      tags: ["#세무조사", "#대응"],
      title: "법인 세무조사 성공적 대응",
      summary: "체계적인 자료 준비와 전문적 대응으로 추징금 최소화",
      service: "세무조사 대응",
      savings: "추징 5,000만원 감면"
    },
    {
      tags: ["#부가가치세", "#제조업"],
      title: "제조업 부가세 환급 전략",
      summary: "��비 투자 및 원자재 매입 시기 조절을 통한 조기 환급 실현",
      service: "부가가치세 신고",
      savings: "3,500만원 환급"
    },
    {
      tags: ["#상속세", "#가업승계"],
      title: "가업 상속 공제 활용",
      summary: "사전 요건 검토 및 지배 구조 정리를 통한 가업 상속 공제 100% 적용",
      service: "상속세 컨설팅",
      savings: "4억 2,000만원 절세"
    },
    {
      tags: ["#법인세", "#벤처기업"],
      title: "벤처기업 인증 및 세액공제",
      summary: "연구소 설립 및 벤처기업 인증을 통한 법인세 50% 감면 혜택 적용",
      service: "법인세 신고",
      savings: "연 5,400만원 절세"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <TopNav onConsultClick={scrollToConsult} />
      <RightActionRail onConsultClick={scrollToConsult} />
      <StickyConsultBar onConsultClick={scrollToConsult} />
      <FloatingActionButtons />

      {/* Hero Section + Category Accordion - Combined for single viewport */}
      <section className="relative min-h-screen pt-32 pb-12 px-6 lg:px-12 flex items-center bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/30 overflow-hidden">
        <div className="max-w-[1400px] mx-auto w-full">
          <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-1.5 items-start mb-6">
            {/* Left: Hero Content */}
            <div className="max-w-4xl ml-[10px]">
              <h1 className="text-[#0F172A] text-left mb-12 text-[1.6875rem] lg:text-[2.75rem]" style={{ fontWeight: 700, lineHeight: '1.5', letterSpacing: '-0.02em' }}>
                <span className="sunkyung-gradient-text" style={{ fontWeight: 700 }}>선경세무법인</span>은<br />
                납세자의 <RotatingText 
                  words={["상황과 업종", "상황과 규모", "상황과 목표"]} 
                  interval={10000}
                  className="sunkyung-gradient-text"
                />에 맞춰<br />
                최적의 <RotatingText 
                  words={["절세금액", "절세 전략", "맞춤솔루션"]} 
                  interval={10000}
                  className="sunkyung-gradient-text"
                />을<br />
                찾아드립니다.
              </h1>

              <div className="flex flex-col gap-4 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#2563EB]" strokeWidth={2.5} />
                  </div>
                  <span className="text-[#0F172A]" style={{ fontSize: '1.0625rem', fontWeight: 400 }}>
                    업종별 전문 세무사 1:1 상담
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#2563EB]/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#2563EB]" strokeWidth={2.5} />
                  </div>
                  <span className="text-[#0F172A]" style={{ fontSize: '1.0625rem', fontWeight: 400 }}>
                    365일 빠른 응답 (평균 30분 이내)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
                <Button
                  onClick={scrollToConsult}
                  className="bg-[#2563EB] hover:bg-[#1e40af] text-white h-14 px-6 sm:px-10 rounded-xl shadow-lg transition-all hover:shadow-xl"
                >
                  <span style={{ fontSize: '1rem', fontWeight: 600 }}>상담 신청하기</span>
                  <ArrowRight className="w-5 h-5 ml-2" strokeWidth={2.5} />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.location.href = 'tel:031-825-4221'}
                  className="h-14 px-6 sm:px-10 rounded-xl border-2 border-[#CBD5E1] text-[#0F172A] hover:bg-[#F8FAFC] transition-all"
                >
                  <Phone className="w-5 h-5 mr-2" strokeWidth={2} />
                  <span style={{ fontSize: '1rem', fontWeight: 600 }}>031-825-4221</span>
                </Button>
              </div>
            </div>

            {/* Right: Consult Card */}
            <div ref={consultCardRef} className="lg:sticky lg:top-32">
              <ConsultCard onConsultClick={scrollToConsult} />
            </div>
          </div>

          {/* Category Accordion - In same viewport */}
          <div className="mt-12">
            <CategoryAccordion />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                PROFESSIONAL TEAM
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontWeight: 800, lineHeight: '1.3', letterSpacing: '-0.02em' }}>
              <span className="block text-[1.375rem] md:text-[2.75rem]">세무사가 만들어 낼 수 있는</span>
              <span className="block text-[1.75rem] md:text-[2.75rem] sunkyung-gradient-text" style={{ fontWeight: 800 }}>그 이상의 가치</span>
              <span className="block text-[1.5rem] md:text-[2.75rem]"><span className="sunkyung-gradient-text" style={{ fontWeight: 800 }}>선경</span>이 보여드립니다.</span>
            </h2>
            
            <p className="text-[#475569] max-w-3xl mx-auto" style={{ fontWeight: 500, lineHeight: '2' }}>
              <span className="block text-[0.9375rem] md:text-[1.375rem]">전문성과 경험을 갖춘 세무사들이</span>
              <span className="block text-[0.9375rem] md:text-[1.375rem]">여러분의 비즈니스를 지원합니다</span>
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[...team].sort((a, b) => {
              const order = ["최병선", "강장수", "이다연"];
              return order.indexOf(a.name) - order.indexOf(b.name);
            }).map((member, index) => (
              <ProfileCard
                key={index}
                {...member}
                onConsultClick={scrollToConsult}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section id="cases" className="py-24 px-6 lg:px-12 bg-[#0F172A]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
              <Badge className="bg-white/10 text-white border-2 border-white/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                SUCCESS CASES
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
            </div>
            
            <h2 className="text-white mb-6" style={{ fontWeight: 800, lineHeight: '1.3', letterSpacing: '-0.02em' }}>
              <span className="block text-[1.375rem] md:text-[2.75rem]">끊임없는 절세의 길,</span>
              <span className="block text-[1.75rem] md:text-[2.75rem] sunkyung-gradient-text" style={{ fontWeight: 800 }}>결과 하나로</span>
              <span className="block text-[1.5rem] md:text-[2.75rem]">증명하겠습니다.</span>
            </h2>
            
            <p className="text-white/70 max-w-3xl mx-auto text-[0.9375rem] md:text-[1.375rem]" style={{ fontWeight: 500, lineHeight: '2' }}>
              실제 고객사의 절세 성공 사례를 확인하세요
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/20 cursor-pointer rounded-full px-4 py-2">
                전체
              </Badge>
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/20 cursor-pointer rounded-full px-4 py-2">
                #세무기장
              </Badge>
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/20 cursor-pointer rounded-full px-4 py-2">
                #재산세
              </Badge>
              <Badge className="bg-white/10 text-white border-white/20 hover:bg-white/20 cursor-pointer rounded-full px-4 py-2">
                #법인전환
              </Badge>
            </div>
            <div className="relative flex-1 md:max-w-sm">
              <Input
                placeholder="사례 검색..."
                className="h-12 pl-12 rounded-[16px] bg-white/10 border-white/20 text-white placeholder:text-white/50"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
            </div>
          </div>

          {/* Case Cards Carousel */}
          <div className="relative">
            <Carousel
              setApi={setApi}
              opts={{
                align: "center",
                loop: true,
                breakpoints: {
                  "(min-width: 768px)": {
                    align: "start",
                  },
                },
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-4">
                {cases.map((caseItem, index) => (
                  <CarouselItem key={index} className="pl-4 basis-auto">
                    <CaseCard {...caseItem} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious 
                className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white/30 backdrop-blur-sm transition-all text-white hover:text-white"
                style={{ marginLeft: '-1.5rem' }}
              />
              <CarouselNext 
                className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white/30 backdrop-blur-sm transition-all text-white hover:text-white"
                style={{ marginRight: '-1.5rem' }}
              />
            </Carousel>
          </div>

          <div className="text-center mt-12">
            <Button
              variant="outline"
              className="h-14 px-8 rounded-[16px] border-2 border-white text-white bg-transparent hover:bg-white hover:text-[#0F172A]"
            >
              <span style={{ fontSize: '1.0625rem', fontWeight: 600 }}>업무사례 전체보기</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Client Section */}
      <section id="proof" className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                CLIENT TRUST
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>
              <span className="block text-[2.25rem] md:text-[2.75rem]" style={{ lineHeight: '1.6' }}><span className="sunkyung-gradient-text" style={{ fontWeight: 800 }}>고객의 신뢰</span>가</span>
              <span className="block text-[2.25rem] md:text-[2.75rem]" style={{ lineHeight: '1.6' }}>증명합니다</span>
            </h2>
            
            <p className="text-[#475569] max-w-3xl mx-auto text-[1.25rem] md:text-[1.375rem]" style={{ fontWeight: 500, lineHeight: '2' }}>
              4,000+ 비즈니스 파트너의 성공 스토리
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          <ClientSection />
        </div>
      </section>

      {/* Stats Hero */}
      <section className="py-20 px-6 lg:px-12 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          <StatsHero />
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                PROFESSIONAL SERVICES
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontSize: '2.75rem', fontWeight: 800, lineHeight: '1.3', letterSpacing: '-0.02em' }}>
              전문 <span className="sunkyung-gradient-text" style={{ fontSize: '2.75rem', fontWeight: 800 }}>세무 서비스</span>
            </h2>
            
            <p className="text-[#475569] max-w-3xl mx-auto text-[0.9375rem] md:text-[1.375rem]" style={{ fontWeight: 500, lineHeight: '2' }}>
              창업부터 성장까지, 모든 단계의 세무를 책임집니다
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          <div className="md:hidden relative">
            <Carousel
              setApi={setServiceApi}
              opts={{
                align: "center",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-4">
                {services.map((service, index) => (
                  <CarouselItem key={index} className="pl-4 basis-auto">
                    <div className="w-[300px]">
                      <ServiceCard
                        {...service}
                        onConsultClick={scrollToConsult}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                {...service}
                onConsultClick={scrollToConsult}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 lg:px-12 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                PRICING GUIDE
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: '1.3', letterSpacing: '-0.02em' }}>
              <span className="sunkyung-gradient-text" style={{ fontSize: '2.5rem', fontWeight: 800 }}>세무기장</span> 요금안내
            </h2>
            
            <p className="text-[#475569] max-w-3xl mx-auto text-[0.875rem] md:text-[1.375rem]" style={{ fontWeight: 500, lineHeight: '2' }}>
              단순 신고가 아닌 체계적 절세 전략을 제공합니다<br />
              투명한 가격으로 최고의 가치를 경험하세요
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <PricingCard
                type="corporate"
                price="문의"
                features={corporateFeatures}
                onConsultClick={scrollToConsult}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 px-6 lg:px-12 bg-[#F8FAFC]">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                TAX INSIGHTS
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontSize: '2.75rem', fontWeight: 800, lineHeight: '1.3', letterSpacing: '-0.02em' }}>
              <span className="sunkyung-gradient-text" style={{ fontSize: '2.75rem', fontWeight: 800 }}>세무 인사이트</span>
            </h2>
            
            <p className="text-[#475569] max-w-3xl mx-auto" style={{ fontSize: '1.125rem', fontWeight: 500, lineHeight: '2' }}>
              사업에 도움이 되는 세무 정보를 공유합니다
            </p>
            
            <div className="flex items-center justify-center gap-3 mt-8">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#48B19E] to-[#2F6CA9] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#2F6CA9] to-[#E5B15A] shadow-lg" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-[#E5B15A] to-[#48B19E] shadow-lg" />
            </div>
          </div>

          {blogsLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-[#2F6CA9]/30 border-t-[#2F6CA9] rounded-full animate-spin" />
                <p className="text-[#475569]" style={{ fontSize: '1rem', fontWeight: 500 }}>
                  최신 블로그 포스트 불러오는 중...
                </p>
              </div>
            </div>
          ) : blogs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog, index) => (
                <BlogCard key={index} {...blog} />
              ))}
            </div>
          ) : (
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <p className="text-[#475569] mb-4" style={{ fontSize: '1rem', fontWeight: 500 }}>
                  블로그 포스트를 불러올 수 없습니다.
                </p>
                <Button
                  onClick={() => window.open('https://blog.naver.com/cpta_choi', '_blank')}
                  className="bg-[#2563EB] hover:bg-[#1e40af] text-white h-12 px-6 rounded-xl"
                >
                  <span style={{ fontSize: '0.9375rem', fontWeight: 600 }}>블로그 직접 방문하기</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 lg:px-12 bg-gradient-to-br from-[#F8FAFC] via-white to-blue-50/30 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-[#48B19E]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-[#2F6CA9]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#E5B15A]/5 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Section Header */}
            <div className="inline-flex items-center justify-center gap-4 mb-8">
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
              <Badge className="bg-gradient-to-r from-[#48B19E]/15 via-[#2F6CA9]/15 to-[#E5B15A]/15 text-[#2F6CA9] border-2 border-[#2F6CA9]/30 rounded-full px-6 py-2.5 shadow-lg" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                GET STARTED NOW
              </Badge>
              <div className="h-[3px] w-16 sunkyung-gradient rounded-full shadow-lg hidden md:block" />
            </div>
            
            <h2 className="text-[#0F172A] mb-6" style={{ fontWeight: 800, lineHeight: '1.95', letterSpacing: '-0.02em' }}>
              <span className="block text-[2.75rem]"><span className="sunkyung-gradient-text" style={{ fontWeight: 800 }}>가장 빠른 해결</span></span>
              <span className="block text-[0.75rem] md:text-[2.75rem]">정확한 절세 전략으로 답하겠습니다.</span>
            </h2>
            
            <p className="text-[#475569] max-w-2xl mx-auto mb-12" style={{ fontSize: '1.125rem', fontWeight: 500, lineHeight: '2' }}>
              지금 바로 상담 신청하고<br />
              전문 세무사의 맞춤 솔루션을 받아보세요
            </p>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="group flex flex-col items-center p-6 bg-white rounded-[20px] border border-line hover:shadow-subtle-lg hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-20 h-20 rounded-full sunkyung-gradient flex items-center justify-center mb-5 shadow-subtle group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 rounded-full sunkyung-gradient opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
                  <MessageCircle className="w-10 h-10 text-white relative z-10" strokeWidth={2.5} />
                </div>
                <h4 className="text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  빠른 회신
                </h4>
                <p className="text-[#475569] text-center" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  <span className="sunkyung-gradient-text" style={{ fontWeight: 700 }}>평균 30분 이내</span><br />
                  신속한 응답
                </p>
              </div>

              <div className="group flex flex-col items-center p-6 bg-white rounded-[20px] border border-line hover:shadow-subtle-lg hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-20 h-20 rounded-full sunkyung-gradient flex items-center justify-center mb-5 shadow-subtle group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 rounded-full sunkyung-gradient opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
                  <Check className="w-10 h-10 text-white relative z-10" strokeWidth={2.5} />
                </div>
                <h4 className="text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  업종별 전문
                </h4>
                <p className="text-[#475569] text-center" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  각 업종에 특화된<br />
                  <span className="sunkyung-gradient-text" style={{ fontWeight: 700 }}>맞춤형 솔루션</span>
                </p>
              </div>

              <div className="group flex flex-col items-center p-6 bg-white rounded-[20px] border border-line hover:shadow-subtle-lg hover:-translate-y-1 transition-all duration-300">
                <div className="relative w-20 h-20 rounded-full sunkyung-gradient flex items-center justify-center mb-5 shadow-subtle group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 rounded-full sunkyung-gradient opacity-50 blur-lg group-hover:opacity-75 transition-opacity" />
                  <ArrowRight className="w-10 h-10 text-white relative z-10" strokeWidth={2.5} />
                </div>
                <h4 className="text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  투명한 견적
                </h4>
                <p className="text-[#475569] text-center" style={{ fontSize: '1rem', lineHeight: '1.6' }}>
                  <span className="sunkyung-gradient-text" style={{ fontWeight: 700 }}>명확한 비용 안내</span><br />
                  숨은 비용 없음
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative inline-block">
              {/* Glow effect behind button */}
              <div className="absolute inset-0 sunkyung-gradient opacity-20 blur-2xl rounded-[24px]" />
              
              <Button
                onClick={scrollToConsult}
                className="relative bg-[#2563EB] hover:bg-[#1e40af] text-white h-20 px-16 rounded-[24px] shadow-subtle-lg hover:shadow-xl transition-all hover:scale-105 group"
              >
                <span style={{ fontSize: '1.375rem', fontWeight: 700 }}>지금 바로 상담 신청하기</span>
                <ArrowRight className="w-7 h-7 ml-3 group-hover:translate-x-2 transition-transform" strokeWidth={2.5} />
              </Button>
            </div>
            
            {/* Trust indicators */}
            <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full sunkyung-gradient" />
                <span className="text-[#475569]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>무료 상담</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full sunkyung-gradient" />
                <span className="text-[#475569]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>즉시 답변</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full sunkyung-gradient" />
                <span className="text-[#475569]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>맞춤 견적</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Consult Modal */}
      <ConsultModal open={consultModalOpen} onOpenChange={setConsultModalOpen} />
    </div>
  );
}