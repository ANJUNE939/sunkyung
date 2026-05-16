import { useEffect, useState, useRef } from "react";

interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const stats: Stat[] = [
  { value: 200, suffix: "억+", label: "누적 절세 금액", prefix: "" },
  { value: 38, suffix: "%", label: "평균 절세율", prefix: "" },
  { value: 4000, suffix: "곳+", label: "비즈니스 파트너", prefix: "" },
  { value: 15, suffix: "년", label: "업계 경력", prefix: "" },
];

function CountUp({ end, duration = 2000, suffix = "", prefix = "" }: { end: number; duration?: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          const startTime = Date.now();
          const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(easeOutQuart * end);
            
            setCount(current);
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return (
    <div ref={elementRef}>
      <span style={{ fontSize: '3.5rem', fontWeight: 700, lineHeight: '1.2' }} className="sunkyung-gradient-text">
        {prefix}{count.toLocaleString()}{suffix}
      </span>
    </div>
  );
}

export function StatsHero() {
  return (
    <div className="relative w-full h-[800px] md:h-[400px] rounded-[24px] overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NjAzOTM2ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/80 to-[#0F172A]/70" />
      
      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 px-6">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                duration={8000}
              />
              <p className="text-white/80 mt-2" style={{ fontSize: '1.0625rem', fontWeight: 500 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
