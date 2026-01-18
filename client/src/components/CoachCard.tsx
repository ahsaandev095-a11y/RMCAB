import { Link } from "wouter";
import { Star, Trophy } from "lucide-react";
import type { Coach } from "@shared/schema";

interface CoachCardProps {
  coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <Link href={`/coach/${coach.id}`}>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group h-full flex flex-col">
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          {coach.imageUrl ? (
            <img 
              src={coach.imageUrl} 
              alt={coach.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
              <Trophy className="w-16 h-16 opacity-50" />
            </div>
          )}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-bold text-[#333333] border border-black/5 shadow-sm">
            {coach.sport}
          </div>
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-[#202020] mb-1 group-hover:text-[#F5C518] transition-colors">
            {coach.name}
          </h3>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-0.5 text-[#F5C518]">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-bold text-[#333333] ml-1">{coach.rating || 0}</span>
            </div>
            <span className="text-gray-300">•</span>
            <span className="text-sm text-[#666666]">{coach.reviewCount || 0} reviews</span>
          </div>
          
          <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
              View Profile
            </span>
            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#F5C518] group-hover:text-[#111111] transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
