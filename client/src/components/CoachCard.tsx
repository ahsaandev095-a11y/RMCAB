import { Link } from "wouter";
import { Star, Instagram } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Coach } from "@shared/schema";

interface CoachCardProps {
  coach: Coach;
}

export function CoachCard({ coach }: CoachCardProps) {
  return (
    <Card 
      className="hover:shadow-lg transition-shadow duration-200 overflow-visible"
      data-testid={`card-coach-${coach.id}`}
    >
      <CardContent className="p-5">
        <h3 
          className="text-lg font-bold text-[#202020] mb-2"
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
        
        <div className="flex items-center gap-3 mb-4" data-testid={`text-stats-${coach.id}`}>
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
          <Button 
            className="w-full bg-[#F5C518] text-[#111111] font-bold border-[#F5C518]"
            data-testid={`button-view-profile-${coach.id}`}
          >
            View Profile
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
