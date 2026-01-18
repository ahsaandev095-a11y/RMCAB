import { useParams, Link, useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useCoach, useCreateReview } from "@/hooks/use-coaches";
import { Star, Share2, Flag, ArrowLeft, User } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { insertReviewSchema } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// Form schema for review - authorName is set server-side from logged in user
const reviewFormSchema = z.object({
  rating: z.coerce.number().min(1).max(5),
  coachId: z.coerce.number(),
  comment: z.string().min(1, "Please write a review"),
});

export default function CoachProfile() {
  const params = useParams();
  const id = Number(params.id);
  const { data: coach, isLoading } = useCoach(id);
  const { mutate: createReview, isPending } = useCreateReview();
  const { toast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showSignInPopup, setShowSignInPopup] = useState(false);
  
  const canReview = isAuthenticated && user?.isAthlete;

  const form = useForm({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      coachId: id,
      rating: 5,
      comment: "",
    },
  });

  const onSubmit = (data: z.infer<typeof reviewFormSchema>) => {
    createReview(data, {
      onSuccess: () => {
        setIsDialogOpen(false);
        form.reset();
        toast({
          title: "Review Submitted",
          description: "Thank you for your feedback!",
          className: "bg-green-50 border-green-200 text-green-900",
        });
      },
      onError: (err) => {
        toast({
          title: "Error",
          description: err.message,
          variant: "destructive",
        });
      },
    });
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
                          <span className="text-2xl font-bold text-[#202020]">{coach.rating}</span>
                        </div>
                        <p className="text-xs text-[#666666]">{coach.reviewCount} total reviews</p>
                      </div>
                      
                      {canReview ? (
                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                          <DialogTrigger asChild>
                            <button 
                              className="btn-primary-yellow px-6 py-3 rounded-lg text-sm font-bold shadow-lg shadow-yellow-500/10"
                              data-testid="button-write-review"
                            >
                              Write a Review
                            </button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md bg-white">
                            <DialogHeader>
                              <DialogTitle>Rate {coach.name}</DialogTitle>
                            </DialogHeader>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                                <div className="flex gap-2">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                      key={star}
                                      type="button"
                                      onClick={() => form.setValue("rating", star)}
                                      className={`p-1 rounded transition-transform hover:scale-110 ${
                                        form.watch("rating") >= star ? "text-[#F5C518]" : "text-gray-200"
                                      }`}
                                      data-testid={`button-rating-${star}`}
                                    >
                                      <Star className="w-8 h-8 fill-current" />
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
                                <textarea 
                                  {...form.register("comment")}
                                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-[#F5C518] focus:border-transparent outline-none h-32 resize-none"
                                  placeholder="Share your experience..."
                                  required
                                  data-testid="input-review-comment"
                                />
                              </div>

                              <button 
                                type="submit" 
                                disabled={isPending}
                                className="w-full btn-primary-yellow py-3 rounded-lg font-bold mt-2 disabled:opacity-50"
                                data-testid="button-submit-review"
                              >
                                {isPending ? "Submitting..." : "Submit Review"}
                              </button>
                            </form>
                          </DialogContent>
                        </Dialog>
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
                          onClick={() => {
                            toast({
                              title: "Athletes Only",
                              description: "Only athletes can submit reviews for coaches",
                              variant: "destructive",
                            });
                          }}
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
                <h3 className="text-xl font-bold text-[#202020] mb-6">Recent Reviews</h3>
                {/* Mock reviews - in real app, fetch these */}
                <div className="space-y-6">
                  {[1, 2].map((i) => (
                    <div key={i} className="pb-6 border-b border-gray-50 last:border-0 last:pb-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="font-bold text-[#333333]">Alex Thompson</div>
                        <span className="text-xs text-gray-400">2 days ago</span>
                      </div>
                      <div className="flex text-[#F5C518] mb-2 text-sm">
                        {"★★★★★".split("").map((s, idx) => <span key={idx}>{s}</span>)}
                      </div>
                      <p className="text-[#666666] text-sm leading-relaxed">
                        Fantastic coaching style! Really helped me improve my form in just a few sessions. 
                        Highly recommend to anyone looking to level up.
                      </p>
                    </div>
                  ))}
                  
                  <div className="pt-2">
                    <button className="text-[#F5C518] font-semibold text-sm hover:underline">
                      View all {coach.reviewCount} reviews
                    </button>
                  </div>
                </div>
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
