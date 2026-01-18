import { useState } from "react";
import { useParams, Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCoach } from "@/hooks/use-coaches";
import { Star, Share2, Flag, ArrowLeft, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface ApprovedReview {
  id: number;
  coachName: string;
  ratingResponseTime: number | null;
  ratingKnowledge: number | null;
  ratingResults: number | null;
  ratingCommunication: number | null;
  communicationStyle: string | null;
  comment: string;
  authorName: string;
  createdAt: string | null;
}

export default function CoachProfile() {
  const params = useParams();
  const id = Number(params.id);
  const { data: coach, isLoading } = useCoach(id);
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [showSignInPopup, setShowSignInPopup] = useState(false);

  const { data: approvedReviews, isLoading: reviewsLoading } = useQuery<ApprovedReview[]>({
    queryKey: ["/api/reviews", coach?.name],
    queryFn: async () => {
      if (!coach?.name) return [];
      const res = await fetch(`/api/reviews/coach/${encodeURIComponent(coach.name)}`);
      if (!res.ok) throw new Error("Failed to fetch reviews");
      return res.json();
    },
    enabled: !!coach?.name,
  });

  const calculateAverageRating = (review: ApprovedReview) => {
    const ratings = [
      review.ratingResponseTime,
      review.ratingKnowledge,
      review.ratingResults,
      review.ratingCommunication,
    ].filter((r): r is number => r !== null);
    if (ratings.length === 0) return 0;
    return ratings.reduce((a, b) => a + b, 0) / ratings.length;
  };

  const formatRating = (rating: number): string => {
    return rating.toFixed(1);
  };

  // Calculate overall coach rating from all approved reviews
  // Formula: Sum of all category ratings / (Total feedbacks × 4)
  const calculateOverallCoachRating = (): { rating: string; count: number } => {
    if (!approvedReviews || approvedReviews.length === 0) {
      return { rating: "0.0", count: 0 };
    }
    
    let totalSum = 0;
    let totalRatings = 0;
    
    approvedReviews.forEach((review) => {
      if (review.ratingResponseTime !== null) {
        totalSum += review.ratingResponseTime;
        totalRatings++;
      }
      if (review.ratingKnowledge !== null) {
        totalSum += review.ratingKnowledge;
        totalRatings++;
      }
      if (review.ratingResults !== null) {
        totalSum += review.ratingResults;
        totalRatings++;
      }
      if (review.ratingCommunication !== null) {
        totalSum += review.ratingCommunication;
        totalRatings++;
      }
    });
    
    if (totalRatings === 0) {
      return { rating: "0.0", count: approvedReviews.length };
    }
    
    // Overall = Sum of all ratings / (number of feedbacks × 4)
    const overallRating = totalSum / (approvedReviews.length * 4);
    return { 
      rating: overallRating.toFixed(1), 
      count: approvedReviews.length 
    };
  };

  const coachOverallRating = calculateOverallCoachRating();

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Unknown";
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const handleWriteReview = () => {
    if (!isAuthenticated) {
      return;
    }
    if (!user?.isAthlete) {
      toast({
        title: "Athletes Only",
        description: "Only athletes can submit reviews for coaches",
        variant: "destructive",
      });
      return;
    }
    navigate("/rate");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#F5C518] border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!coach) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
          <h2 className="text-2xl font-bold text-[#202020] mb-2">Coach Not Found</h2>
          <p className="text-[#666666] mb-6">The coach you are looking for doesn't exist or has been removed.</p>
          <Link href="/">
            <button className="btn-primary-yellow px-6 py-3 rounded-lg">Return Home</button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-grow py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-5xl">
          <Link href="/">
            <button className="flex items-center gap-2 text-[#666666] hover:text-[#202020] mb-6 font-medium transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Search
            </button>
          </Link>

          {/* Profile Header Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="h-32 bg-[#202020] relative">
              <div className="absolute top-4 right-4 flex gap-2">
                <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-sm transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-sm transition-colors">
                  <Flag className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="px-8 pb-8">
              <div className="flex flex-col md:flex-row gap-6 items-start -mt-12">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl bg-white p-1 shadow-lg ring-1 ring-black/5">
                  {coach.imageUrl ? (
                    <img src={coach.imageUrl} alt={coach.name} className="w-full h-full object-cover rounded-lg bg-gray-100" />
                  ) : (
                    <div className="w-full h-full bg-gray-100 rounded-lg flex items-center justify-center">
                      <User className="w-16 h-16 text-gray-400" />
                    </div>
                  )}
                </div>
                
                <div className="flex-grow pt-2 md:pt-14">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-3xl font-extrabold text-[#202020] mb-2">{coach.name}</h1>
                      <div className="flex items-center gap-4 text-sm text-[#666666] mb-3">
                        <span className="font-medium text-[#333333]">
                          {coach.sport} Coach
                        </span>
                        {coach.instagram && (
                          <>
                            <span className="text-gray-300">|</span>
                            <span className="flex items-center gap-1">
                              @{coach.instagram.replace('@', '')}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden md:block">
                        <div className="flex items-center gap-1 text-[#F5C518] justify-end">
                          <Star className="w-5 h-5 fill-current" />
                          <span className="text-2xl font-bold text-[#202020]" data-testid="coach-overall-rating">{coachOverallRating.rating}</span>
                        </div>
                        <p className="text-xs text-[#666666]" data-testid="coach-feedback-count">{coachOverallRating.count} {coachOverallRating.count === 1 ? 'feedback' : 'feedbacks'}</p>
                      </div>
                      
                      {isAuthenticated && user?.isAthlete ? (
                        <button 
                          onClick={handleWriteReview}
                          className="btn-primary-yellow px-6 py-3 rounded-lg text-sm font-bold shadow-lg shadow-yellow-500/10"
                          data-testid="button-write-review"
                        >
                          Write a Review
                        </button>
                      ) : !isAuthenticated ? (
                        <Popover open={showSignInPopup} onOpenChange={setShowSignInPopup}>
                          <PopoverTrigger asChild>
                            <button 
                              onClick={() => setShowSignInPopup(true)}
                              className="btn-primary-yellow px-6 py-3 rounded-lg text-sm font-bold shadow-lg shadow-yellow-500/10"
                              data-testid="button-write-review"
                            >
                              Write a Review
                            </button>
                          </PopoverTrigger>
                          <PopoverContent 
                            className="w-auto px-4 py-2 text-sm font-medium text-white border-0"
                            style={{ backgroundColor: '#8B4513' }}
                            sideOffset={8}
                          >
                            Please Sign-in to Rate your Coach
                          </PopoverContent>
                        </Popover>
                      ) : (
                        <button 
                          onClick={handleWriteReview}
                          className="btn-primary-yellow px-6 py-3 rounded-lg text-sm font-bold shadow-lg shadow-yellow-500/10"
                          data-testid="button-write-review"
                        >
                          Write a Review
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* About & Stats Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-[#202020] mb-4">About Coach</h3>
                <p className="text-[#666666] leading-relaxed">
                  Dedicated {coach.sport} coach with over 10 years of experience training athletes of all levels. 
                  Focuses on technique, mental resilience, and personalized training plans. 
                  Passionate about helping individuals achieve their personal best.
                </p>
              </section>

              <section className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-xl font-bold text-[#202020] mb-6">
                  Reviews {approvedReviews && approvedReviews.length > 0 && `(${approvedReviews.length})`}
                </h3>
                {reviewsLoading ? (
                  <div className="flex justify-center py-6">
                    <div className="w-6 h-6 border-4 border-[#F5C518] border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : !approvedReviews || approvedReviews.length === 0 ? (
                  <p className="text-[#666666] text-center py-6">
                    No reviews yet. Be the first to rate this coach!
                  </p>
                ) : (
                  <div className="space-y-6">
                    {approvedReviews.slice(0, 5).map((review) => (
                      <div key={review.id} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0" data-testid={`review-${review.id}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div className="font-bold text-[#333333]">{review.authorName}</div>
                          <span className="text-xs text-gray-400">{formatDate(review.createdAt)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#F5C518] mb-2 text-sm">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star 
                                key={star} 
                                className={`w-4 h-4 ${star <= Math.round(calculateAverageRating(review)) ? "fill-current" : "text-gray-200"}`} 
                              />
                            ))}
                          </div>
                          <span className="font-bold text-[#202020]" data-testid={`review-rating-${review.id}`}>
                            {formatRating(calculateAverageRating(review))}
                          </span>
                        </div>
                        {review.communicationStyle && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {review.communicationStyle.split(", ").map((style, idx) => (
                              <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                                {style}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="text-[#666666] text-sm leading-relaxed">
                          {review.comment}
                        </p>
                      </div>
                    ))}
                    
                    {approvedReviews.length > 5 && (
                      <div className="pt-2">
                        <button className="text-[#F5C518] font-semibold text-sm hover:underline">
                          View all {approvedReviews.length} reviews
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </section>
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                <h3 className="font-bold text-[#202020] mb-4">Credentials</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm text-[#666666]">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Certified Professional
                  </li>
                  <li className="flex items-center gap-3 text-sm text-[#666666]">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    Background Checked
                  </li>
                  <li className="flex items-center gap-3 text-sm text-[#666666]">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    10+ Years Experience
                  </li>
                </ul>
                
                <hr className="my-6 border-gray-100" />
                
                <button className="w-full btn-secondary-dark py-3 rounded-lg font-bold mb-3">
                  Contact Coach
                </button>
                <button className="w-full btn-secondary-light py-3 rounded-lg font-bold">
                  Visit Website
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
