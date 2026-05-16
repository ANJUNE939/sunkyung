import { Calendar, ArrowRight } from "lucide-react";
import { Badge } from "./ui/badge";

interface BlogCardProps {
  thumbnail: string;
  category: string;
  title: string;
  date: string;
  link?: string;
}

export function BlogCard({ thumbnail, category, title, date, link = "#" }: BlogCardProps) {
  return (
    <a
      href={link}
      target={link !== "#" ? "_blank" : undefined}
      rel={link !== "#" ? "noopener noreferrer" : undefined}
      className="group block bg-white rounded-[20px] overflow-hidden border border-line hover:shadow-subtle-lg transition-all duration-300 hover:-translate-y-1"
    >
      {/* Thumbnail */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="absolute top-4 left-4">
          <Badge className="bg-white/90 backdrop-blur-sm text-[#0F172A] border-none shadow-lg group-hover:bg-gradient-to-r group-hover:from-[#48B19E] group-hover:via-[#2F6CA9] group-hover:to-[#E5B15A] group-hover:text-white transition-all duration-300">
            {category}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative">
        {/* Subtle gradient accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1 sunkyung-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <h4 className="text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors" style={{ fontSize: '1.125rem', fontWeight: 700, lineHeight: '1.5' }}>
          {title}
        </h4>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-muted group-hover:text-[#2563EB] transition-colors">
            <Calendar className="w-4 h-4" />
            <span style={{ fontSize: '0.875rem' }}>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-[#2563EB]">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              자세히보기
            </span>
            <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </a>
  );
}
