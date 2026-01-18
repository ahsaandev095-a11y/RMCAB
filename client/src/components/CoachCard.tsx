import { Link } from "wouter";
import { Star, Instagram } from "lucide-react";
import type { Coach } from "@shared/schema";

interface CoachCardProps {
  coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <div 
      className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer overflow-hidden group"
      data-testid={`card-coach-${coach.id}`}
    >
      <div className="p-5">
        <h3 
          className="text-lg font-bold text-[#202020] mb-2 group-hover:text-[#F5C518] transition-colors"
          data-testid={`text-coach-name-${coach.id}`}
        >
          {coach.name}
        </h3>
        
        {coach.instagram && (
          <div className="flex items-center gap-1.5 text-[#666666] text-sm mb-3" data-testid={`text-instagram-${coach.id}`}>
            <Instagram className="w-4 h-4" />
            <span>@{coach.instagram.replace('@', '')}</span>
          </div>
        )}
        
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1 text-[#F5C518]">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-bold text-[#333333]" data-testid={`text-rating-${coach.id}`}>{coach.rating || 0}</span>
          </div>
          <span className="text-gray-300">|</span>
          <span className="text-sm text-[#666666]" data-testid={`text-reviews-${coach.id}`}>
            {coach.reviewCount || 0} reviews
          </span>
        </div>
        
        <Link href={`/coach/${coach.id}`}>
          <button 
            className="w-full btn-primary-yellow py-2.5 rounded-md text-sm font-bold"
            data-testid={`button-view-profile-${coach.id}`}
          >
            View Profile
          </button>
        </Link>
      </div>
    </div>
  );
}
