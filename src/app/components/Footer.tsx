import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { SunkyungLogo } from "./SunkyungLogo";

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <SunkyungLogo width={200} variant="light" />
              <p className="text-white/90 mt-3" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
                북부본부 · 대표세무사 최병선
              </p>
            </div>
            <div className="space-y-2 text-sm text-white/60">
              <p>사업자등록번호: 125-85-48824</p>
              <p>© 2025 Sunkyung Tax & Accounting Corp. All rights reserved.</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white mb-4" style={{ fontSize: '1.0625rem', fontWeight: 600 }}>
              빠른 메뉴
            </h5>
            <ul className="space-y-2">
              {['경리 아웃소싱', '전문가 소개', '고객후기', '업무사례', '칼럼', '게시판상담'].map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${item}`}
                    className="text-white/60 hover:text-white transition-colors"
                    style={{ fontSize: '0.9375rem' }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white mb-4" style={{ fontSize: '1.0625rem', fontWeight: 600 }}>
              연락처
            </h5>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#48B19E] flex-shrink-0" />
                <div>
                  <p className="text-white/90" style={{ fontSize: '0.9375rem' }}>031-825-4221</p>
                  <p className="text-white/60 text-xs">평일 09:00 - 18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#48B19E] flex-shrink-0" />
                <p className="text-white/90" style={{ fontSize: '0.9375rem' }}>contact@sunkyung.com</p>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#48B19E] flex-shrink-0" />
                <p className="text-white/90" style={{ fontSize: '0.9375rem' }}>
                  경기 의정부시 금오동 446-21 6층
                  <br />
                  준명빌딩
                </p>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h5 className="text-white mb-4" style={{ fontSize: '1.0625rem', fontWeight: 600 }}>
              소셜 미디어
            </h5>
            <div className="flex gap-3">
              <a
                href="https://pf.kakao.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6 pt-6 border-t border-white/10">
              <p className="text-white/60 text-xs mb-2">상담 가능 시간</p>
              <p className="text-white/90" style={{ fontSize: '0.875rem' }}>
                평일 09:00 - 18:00
              </p>
              <p className="text-white/60 text-xs mt-1">
                주말 및 공휴일 휴무
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap gap-4 text-sm text-white/60">
              <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
              <a href="#" className="hover:text-white transition-colors">이용약관</a>
              <a href="#" className="hover:text-white transition-colors">면책공고</a>
            </div>
            <p className="text-white/40 text-xs">
              고객 로고 및 후기는 사전 동의를 받아 게재되었습니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
