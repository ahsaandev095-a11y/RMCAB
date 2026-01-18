import logo from "@assets/Logo_1768734204427.jpeg";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[#202020] text-white pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded bg-white/10 p-0.5 overflow-hidden">
                 <img src={logo} alt="Rate My Coach" className="w-full h-full object-cover rounded" />
              </div>
              <span className="font-bold text-lg tracking-tight">Rate My Coach</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering athletes to make informed decisions and helping coaches build their reputation through honest feedback.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white">For Athletes</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/search" className="hover:text-[#F5C518] transition-colors">Find a Coach</Link></li>
              <li><Link href="/write-review" className="hover:text-[#F5C518] transition-colors">Write a Review</Link></li>
              <li><Link href="/guidelines" className="hover:text-[#F5C518] transition-colors">Community Guidelines</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white">For Coaches</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/claim-profile" className="hover:text-[#F5C518] transition-colors">Claim Profile</Link></li>
              <li><Link href="/coach-resources" className="hover:text-[#F5C518] transition-colors">Resources</Link></li>
              <li><Link href="/business" className="hover:text-[#F5C518] transition-colors">Business Solutions</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/about" className="hover:text-[#F5C518] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#F5C518] transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-[#F5C518] transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© 2024 Rate My Coach. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
