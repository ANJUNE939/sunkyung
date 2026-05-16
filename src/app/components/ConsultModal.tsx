import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Building2, User, Phone, Mail, MessageSquare, FileText, AlertCircle } from "lucide-react";

interface ConsultModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ConsultModal({ open, onOpenChange }: ConsultModalProps) {
  const [activeTab, setActiveTab] = useState("accounting");
  const [businessType, setBusinessType] = useState("corporate");
  const [consultMethod, setConsultMethod] = useState("kakao");
  
  // Form states
  const [businessNumber, setBusinessNumber] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [consultContent, setConsultContent] = useState("");
  
  // Checkbox states
  const [termsAgree, setTermsAgree] = useState(false);
  const [privacyAgree, setPrivacyAgree] = useState(false);
  const [marketingAgree, setMarketingAgree] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted");
    onOpenChange(false);
  };

  const formatBusinessNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 5) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 10)}`;
  };

  const formatPhoneNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '');
    if (numbers.length <= 3) return numbers;
    if (numbers.length <= 7) return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        {/* Header with Background */}
        <div className="relative h-32 bg-gradient-to-br from-[#0F172A] via-[#1e293b] to-[#334155] overflow-hidden">
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#48B19E]/20 to-transparent rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tl from-[#E5B15A]/20 to-transparent rounded-full blur-2xl" />
          
          <div className="relative z-10 h-full flex flex-col items-center justify-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-[3px] w-12 sunkyung-gradient rounded-full shadow-lg" />
              <Badge className="bg-white/10 text-white border border-white/30 rounded-full px-4 py-1.5" style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                CONSULTATION
              </Badge>
              <div className="h-[3px] w-12 sunkyung-gradient rounded-full shadow-lg" />
            </div>
            <DialogTitle className="text-white text-center" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              상담 신청하기
            </DialogTitle>
          </div>
        </div>
        
        {/* Hidden description for accessibility */}
        <DialogDescription className="sr-only">
          세무기장 또는 양도·상속·증여 상담을 신청하실 수 있습니다. 필요한 정보를 입력해주시면 전문 세무사가 연락드리겠습니다.
        </DialogDescription>

        {/* Form Content */}
        <div className="p-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 h-auto p-1 bg-[#F8FAFC] rounded-xl">
              <TabsTrigger 
                value="accounting" 
                className="rounded-lg py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
                style={{ fontSize: '1rem', fontWeight: 600 }}
              >
                <Building2 className="w-4 h-4 mr-2" />
                세무기장
              </TabsTrigger>
              <TabsTrigger 
                value="property" 
                className="rounded-lg py-3 data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
                style={{ fontSize: '1rem', fontWeight: 600 }}
              >
                <FileText className="w-4 h-4 mr-2" />
                양도·상속·증여
              </TabsTrigger>
            </TabsList>

            {/* Accounting Tab */}
            <TabsContent value="accounting" className="mt-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header Message */}
                <div className="bg-gradient-to-r from-[#48B19E]/10 via-[#2F6CA9]/10 to-[#E5B15A]/10 border border-[#2F6CA9]/20 rounded-xl p-4">
                  <p className="text-[#0F172A] text-center" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                    상담 방식과 대표님 정보와 상담 내용을 적어주세요
                  </p>
                </div>

                {/* Business Type */}
                <div className="space-y-3">
                  <Label className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    사업자 유형 <span className="text-[#DC2626]">*</span>
                  </Label>
                  <RadioGroup value={businessType} onValueChange={setBusinessType} className="flex gap-4">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="corporate" id="corporate" />
                      <Label htmlFor="corporate" className="cursor-pointer" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        법인 사업자
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="individual" id="individual" />
                      <Label htmlFor="individual" className="cursor-pointer" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        개인 사업자
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Business Number */}
                <div className="space-y-3">
                  <Label htmlFor="business-number" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    사업자 등록번호 <span className="text-[#DC2626]">*</span>
                  </Label>
                  <Input
                    id="business-number"
                    type="text"
                    placeholder="예) 118-87-01232"
                    value={businessNumber}
                    onChange={(e) => setBusinessNumber(formatBusinessNumber(e.target.value))}
                    maxLength={12}
                    className="h-12 rounded-xl border-2 focus:border-[#2563EB]"
                    required
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    휴대폰 번호 <span className="text-[#DC2626]">*</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
                    maxLength={13}
                    className="h-12 rounded-xl border-2 focus:border-[#2563EB]"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    이메일
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl border-2 focus:border-[#2563EB]"
                  />
                </div>

                {/* Consult Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="content" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                      상담 내용
                    </Label>
                    <span className="text-[#64748B]" style={{ fontSize: '0.8125rem' }}>
                      {consultContent.length}/500
                    </span>
                  </div>
                  <Textarea
                    id="content"
                    placeholder="궁금하신 내용을 자유롭게 작성해주세요"
                    value={consultContent}
                    onChange={(e) => setConsultContent(e.target.value.slice(0, 500))}
                    className="min-h-32 rounded-xl border-2 focus:border-[#2563EB] resize-none"
                  />
                </div>

                {/* Terms Agreement */}
                <div className="space-y-4 pt-4 border-t border-line">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="terms"
                      checked={termsAgree}
                      onCheckedChange={(checked) => setTermsAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="terms" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        서비스 이용약관 동의 <span className="text-[#DC2626]">*</span>
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="privacy"
                      checked={privacyAgree}
                      onCheckedChange={(checked) => setPrivacyAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="privacy" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        개인정보 수집/이용 동의 <span className="text-[#DC2626]">*</span>
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="marketing"
                      checked={marketingAgree}
                      onCheckedChange={(checked) => setMarketingAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="marketing" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        마케팅 수신 동의(선택)
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!termsAgree || !privacyAgree || !businessNumber || !phoneNumber}
                  className="w-full h-14 rounded-xl bg-[#0F172A] hover:bg-[#1e293b] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  style={{ fontSize: '1.0625rem', fontWeight: 600 }}
                >
                  상담요청하기
                </Button>
              </form>
            </TabsContent>

            {/* Property Tax Tab */}
            <TabsContent value="property" className="mt-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header Message */}
                <div className="bg-gradient-to-r from-[#48B19E]/10 via-[#2F6CA9]/10 to-[#E5B15A]/10 border border-[#2F6CA9]/20 rounded-xl p-4">
                  <p className="text-[#0F172A] text-center" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                    상속·증여·양도 등 세금 관련 문의를 남겨주시면<br />전문 세무사가 직접 연락 드리겠습니다.
                  </p>
                </div>

                {/* Consult Method */}
                <div className="space-y-3">
                  <Label className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    상담 방식 <span className="text-[#DC2626]">*</span>
                  </Label>
                  <RadioGroup value={consultMethod} onValueChange={setConsultMethod} className="flex gap-4">
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="kakao" id="kakao" />
                      <Label htmlFor="kakao" className="cursor-pointer" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        카카오톡 상담
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 flex-1">
                      <RadioGroupItem value="phone" id="phone-consult" />
                      <Label htmlFor="phone-consult" className="cursor-pointer" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        전화 상담
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Phone Number */}
                <div className="space-y-3">
                  <Label htmlFor="phone-property" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    휴대폰 번호 <span className="text-[#DC2626]">*</span>
                  </Label>
                  <Input
                    id="phone-property"
                    type="tel"
                    placeholder="010-1234-5678"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(formatPhoneNumber(e.target.value))}
                    maxLength={13}
                    className="h-12 rounded-xl border-2 focus:border-[#2563EB]"
                    required
                  />
                </div>

                {/* Name */}
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    이름
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="홍길동"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-12 rounded-xl border-2 focus:border-[#2563EB]"
                  />
                </div>

                {/* Consult Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="content-property" className="text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                      상담 내용
                    </Label>
                    <span className="text-[#64748B]" style={{ fontSize: '0.8125rem' }}>
                      {consultContent.length}/500
                    </span>
                  </div>
                  <Textarea
                    id="content-property"
                    placeholder="궁금하신 내용을 자유롭게 작성해주세요"
                    value={consultContent}
                    onChange={(e) => setConsultContent(e.target.value.slice(0, 500))}
                    className="min-h-32 rounded-xl border-2 focus:border-[#2563EB] resize-none"
                  />
                </div>

                {/* Notice */}
                <div className="bg-[#EFF6FF] border border-[#2563EB]/30 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                  <p className="text-[#2563EB]" style={{ fontSize: '0.9375rem', fontWeight: 600 }}>
                    💡 컨설팅 전문 세무사 1:1 상담은 유료로 진행 됩니다.
                  </p>
                </div>

                {/* Terms Agreement */}
                <div className="space-y-4 pt-4 border-t border-line">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="terms-property"
                      checked={termsAgree}
                      onCheckedChange={(checked) => setTermsAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="terms-property" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        서비스 이용약관 동의 <span className="text-[#DC2626]">*</span>
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="privacy-property"
                      checked={privacyAgree}
                      onCheckedChange={(checked) => setPrivacyAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="privacy-property" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        개인정보 수집/이용 동의 <span className="text-[#DC2626]">*</span>
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="marketing-property"
                      checked={marketingAgree}
                      onCheckedChange={(checked) => setMarketingAgree(checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <Label htmlFor="marketing-property" className="cursor-pointer text-[#0F172A]" style={{ fontSize: '0.9375rem', fontWeight: 500 }}>
                        마케팅 수신 동의(선택)
                        <button type="button" className="ml-2 text-[#2563EB] underline" style={{ fontSize: '0.8125rem' }}>
                          자세히보기
                        </button>
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={!termsAgree || !privacyAgree || !phoneNumber}
                  className="w-full h-14 rounded-xl bg-[#0F172A] hover:bg-[#1e293b] text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  style={{ fontSize: '1.0625rem', fontWeight: 600 }}
                >
                  상담요청하기
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
