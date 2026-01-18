import { useState } from "react";
import { Link, useLocation } from "wouter";
import logo from "@assets/Logo_1768734204427.jpeg";

export default function Auth() {
  const [location] = useLocation();
  const isRegister = location === "/register";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      {/* Left Side - Form */}
      <div className="flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12">
        <div className="mb-12">
          <Link href="/">
             <div className="flex items-center gap-3 cursor-pointer group w-fit">
              <div className="w-8 h-8 rounded bg-[#202020] p-0.5 overflow-hidden">
                 <img src={logo} alt="Logo" className="w-full h-full object-cover rounded" />
              </div>
              <span className="font-bold text-lg text-[#202020] group-hover:text-[#F5C518] transition-colors">
                Rate My Coach
              </span>
            </div>
          </Link>
        </div>

        <div className="max-w-sm w-full mx-auto">
          <h1 className="text-3xl font-extrabold text-[#202020] mb-2">
            {isRegister ? "Create an account" : "Welcome back"}
          </h1>
          <p className="text-[#666666] mb-8">
            {isRegister 
              ? "Join the community to find and review coaches." 
              : "Please enter your details to sign in."}
          </p>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#F5C518] focus:border-transparent outline-none transition-all"
                placeholder="name@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#333333] mb-1">Password</label>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#F5C518] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>

            <button className="w-full btn-primary-yellow py-3.5 rounded-lg font-bold text-base shadow-lg shadow-yellow-500/20">
              {isRegister ? "Create Account" : "Sign In"}
            </button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <button className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 text-[#333333] py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-[#666666]">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link href={isRegister ? "/login" : "/register"} className="text-[#F5C518] font-bold hover:underline">
              {isRegister ? "Sign in" : "Sign up"}
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image/Decoration */}
      <div className="hidden lg:block bg-[#202020] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-transparent mix-blend-overlay"></div>
        {/* Abstract pattern or premium image would go here */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="absolute bottom-20 left-16 max-w-md text-white z-10">
          <h2 className="text-4xl font-extrabold mb-4">Elevate your game.</h2>
          <p className="text-lg text-gray-400">Join the fastest growing community of athletes and coaches dedicated to excellence through feedback.</p>
        </div>
      </div>
    </div>
  );
}
