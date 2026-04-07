"use client";
import Link from "next/link";
import { useState } from "react";
import TirunbaLogoWhite from "@/components/brand/TirunbaLogoWhite";
import Checkbox from "@/design-system/checkboxes";

export default function SignInPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [remember, setRemember] = useState(false);
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => { setLoading(false); window.location.href = "/"; }, 1500);
  }
  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #388638 0%, #2f8380 100%)" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between p-16 w-[480px] shrink-0">
        <div className="h-12 flex items-center">
          <TirunbaLogoWhite size="web" />
        </div>
        <div>
          <h2 className="text-[36px] font-bold text-white leading-[44px] mb-4">Welcome back to your Ethiopian community hub</h2>
          <p className="text-[16px] text-white/70">News, jobs, events, and a marketplace — all powered by Tirunba.</p>
        </div>
        <p className="text-white/40 text-[13px]">© {new Date().getFullYear()} Tirunba</p>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-[24px] w-full max-w-[440px] p-10 shadow-[0_24px_64px_rgba(0,0,0,0.15)]">
          <h1 className="text-[28px] font-bold text-[#012730] mb-1">Sign In</h1>
          <p className="text-[15px] text-[#5b7575] mb-8">Don&apos;t have an account? <Link href="/auth/sign-up" className="text-[#3fa8be] font-semibold hover:underline">Sign Up</Link></p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {error && <div className="bg-[#fbe6e8] text-[#d00416] text-[14px] font-medium px-4 py-3 rounded-[8px]">{error}</div>}

            <div className="relative">
              <div className="absolute left-5 top-[-8px] z-10 bg-white px-1"><span className="text-[10px] text-[#5b7575]">Email</span></div>
              <input required type="email" placeholder="you@example.com" className="w-full h-12 border border-[#e7e7e7] rounded-[8px] px-5 text-[14px] font-medium text-[#012730] outline-none focus:border-[#50ac40] mt-2 placeholder:text-[#5b7575]/40" />
            </div>
            <div className="relative">
              <div className="absolute left-5 top-[-8px] z-10 bg-white px-1"><span className="text-[10px] text-[#5b7575]">Password</span></div>
              <input required type="password" placeholder="••••••••" className="w-full h-12 border border-[#e7e7e7] rounded-[8px] px-5 text-[14px] font-medium text-[#012730] outline-none focus:border-[#50ac40] mt-2 placeholder:text-[#5b7575]/40" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex select-none items-center gap-2">
                <Checkbox id="signin-remember" checked={remember} onChange={setRemember} />
                <button
                  type="button"
                  className="pt-0.5 text-left text-[14px] text-[#5b7575] hover:text-[#012730]"
                  onClick={() => setRemember(!remember)}
                >
                  Remember me
                </button>
              </div>
              <a href="#" className="text-[14px] text-[#3fa8be] hover:underline">Forgot password?</a>
            </div>
            <button type="submit" disabled={loading} className="w-full h-12 bg-[#50ac40] hover:bg-[#408a32] disabled:opacity-60 text-white font-semibold text-[16px] rounded-[10px] transition-colors">
              {loading ? "Signing in…" : "Sign In"}
            </button>

            <div className="flex items-center gap-3"><div className="flex-1 h-px bg-[#e7e7e7]" /><span className="text-[13px] text-[#5b7575]">or</span><div className="flex-1 h-px bg-[#e7e7e7]" /></div>
            <button type="button" className="w-full h-12 border border-[#e7e7e7] hover:border-[#50ac40] text-[#012730] font-medium text-[15px] rounded-[10px] transition-colors">Continue with Google</button>
          </form>
        </div>
      </div>
    </div>
  );
}
