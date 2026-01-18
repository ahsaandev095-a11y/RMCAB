import { Header } from "@/components/Header";
import { SearchHero } from "@/components/SearchHero";
import { Footer } from "@/components/Footer";
import { CoachCard } from "@/components/CoachCard";
import { useCoaches } from "@/hooks/use-coaches";
import { Trophy, TrendingUp, ShieldCheck } from "lucide-react";

export default function Home() {
  const { data: coaches, isLoading } = useCoaches();

  // Mock featured coaches if DB is empty to show UI
  const displayCoaches = coaches && coaches.length > 0 ? coaches : [
    { id: 1, name: "Sarah Johnson", sport: "Tennis", rating: 5, reviewCount: 42, imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=400" },
    { id: 2, name: "Mike Chen", sport: "Weightlifting", rating: 4, reviewCount: 15, imageUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=400" },
    { id: 3, name: "Jessica Davis", sport: "Swimming", rating: 5, reviewCount: 89, imageUrl: "https://images.unsplash.com/photo-1600091106755-d5f02128e6aa?auto=format&fit=crop&q=80&w=400" },
    { id: 4, name: "David Wilson", sport: "Basketball", rating: 4, reviewCount: 23, imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-grow">
        <SearchHero />
        
        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Trophy, title: "Top Rated Coaches", desc: "Find the best talent in your area based on verified athlete reviews." },
                { icon: ShieldCheck, title: "Verified Reviews", desc: "We ensure every review comes from a real experience." },
                { icon: TrendingUp, title: "Improve Your Game", desc: "Connect with mentors who have a proven track record of success." }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-14 h-14 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#202020] mb-2">{feature.title}</h3>
                  <p className="text-[#666666] leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Coaches */}
        <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4 max-w-7xl">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#202020] mb-2">Featured Coaches</h2>
                <p className="text-[#666666]">Discover highest-rated mentors trending this week</p>
              </div>
              <a href="/search" className="hidden md:block text-[#111111] font-semibold border-b-2 border-[#F5C518] hover:text-[#F5C518] transition-colors pb-1">
                View all coaches
              </a>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map(n => (
                  <div key={n} className="h-80 bg-white rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {displayCoaches.map((coach: any) => (
                  <CoachCard key={coach.id} coach={coach} />
                ))}
              </div>
            )}
            
            <div className="mt-12 text-center md:hidden">
              <button className="px-6 py-3 rounded-lg border border-gray-200 font-semibold text-[#333333]">
                View all coaches
              </button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#202020] text-white relative overflow-hidden">
           {/* Abstract Decoration */}
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
           
           <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
             <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Are you a Coach?</h2>
             <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
               Claim your profile today to start gathering reviews and growing your business. 
               Join thousands of coaches who use our platform.
             </p>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <button className="px-8 py-4 rounded-lg bg-[#F5C518] text-[#111111] font-bold text-lg hover:bg-[#E6B800] transition-transform hover:-translate-y-0.5 shadow-xl shadow-yellow-500/20">
                 Claim Profile
               </button>
               <button className="px-8 py-4 rounded-lg bg-transparent border border-white/20 text-white font-bold text-lg hover:bg-white/10 transition-colors">
                 Learn More
               </button>
             </div>
           </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
