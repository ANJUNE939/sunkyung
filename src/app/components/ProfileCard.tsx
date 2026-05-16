import { useState } from "react";
import { ArrowRight, Award, MousePointerClick } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface ProfileCardProps {
  name: string;
  role: string;
  specialties: string[];
  highlights: string[];
  image: string;
  objectPosition?: string;
  onConsultClick: () => void;
}

export function ProfileCard({ name, role, specialties, highlights, image, objectPosition = "object-[center_20%]", onConsultClick }: ProfileCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative rounded-[20px] overflow-hidden bg-white border border-line shadow-subtle hover:shadow-subtle-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={image}
          alt={name}
          className={`w-full h-full object-cover ${objectPosition}`}
        />
      </div>

      {/* Basic Info */}
      <div className="p-6">
        <div className="mb-4">
          <h4 className="text-[#0F172A] mb-1" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
            {role} {name}
          </h4>
          <div className="flex flex-wrap gap-2 mt-3">
            {specialties.map((specialty, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-blue-50 text-[#2563EB] border-none rounded-full px-3 py-1"
              >
                {specialty}
              </Badge>
            ))}
          </div>
        </div>

        {/* Hover Content */}
        <div
          className={`transition-all duration-300 ${
            isHovered ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="pt-4 border-t border-line space-y-3 mb-4">
            {highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-2">
                <Award className="w-4 h-4 text-[#48B19E] flex-shrink-0 mt-0.5" />
                <span className="text-[#0F172A]" style={{ fontSize: '0.875rem' }}>
                  {highlight}
                </span>
              </div>
            ))}
          </div>

          <div className="flex gap-2">
            <Button
              onClick={onConsultClick}
              className="flex-1 bg-[#2563EB] hover:bg-[#1e40af] text-white h-11 rounded-[12px]"
            >
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>상담 요청</span>
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-11 rounded-[12px] border-[#2563EB] text-[#2563EB]"
            >
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>프로필 상세</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Default CTA when not hovered */}
        {!isHovered && (
          <div className="flex justify-center mt-4">
            <MousePointerClick className="w-6 h-6 text-[#0F172A]" strokeWidth={2} />
          </div>
        )}
      </div>
    </div>
  );
}
