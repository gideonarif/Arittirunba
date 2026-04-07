"use client";
import Link from "next/link";
import { useState } from "react";
import TirunbaLogoWhite from "@/components/brand/TirunbaLogoWhite";
import Checkbox from "@/design-system/checkboxes";

export default function SignUpPage() {
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!termsAccepted) {
      setTermsError("Please accept the Terms of Service and Privacy Policy to continue.");
      return;
    }
    setTermsError("");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/";
    }, 1500);
  }
  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #388638 0%, #2f8380 100%)" }}>
      <div className="hidden lg:flex flex-col justify-between p-16 w-[480px] shrink-0">
        <div className="h-12 flex items-center">
          <TirunbaLogoWhite size="web" />
        </div>
        <div>
          <h2 className="text-[36px] font-bold text-white leading-[44px] mb-4">Join millions of Ethiopians on Tirunba</h2>
          <p className="text-[16px] text-white/70">Your community awaits — news, careers, events, and authentic Ethiopian products.</p>
        </div>
        <p className="text-white/40 text-[13px]">© {new Date().getFullYear()} Tirunba</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-[24px] w-full max-w-[440px] p-10 shadow-[0_24px_64px_rgba(0,0,0,0.15)]">
          <h1 className="text-[28px] font-bold text-[#012730] mb-1">Create Account</h1>
          <p className="text-[15px] text-[#5b7575] mb-8">Already have an account? <Link href="/auth/sign-in" className="text-[#3fa8be] font-semibold hover:underline">Sign In</Link></p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              {[["First Name","text"],["Last Name","text"]].map(([label, type]) => (
                <div key={label} className="relative">
                  <div className="absolute left-4 top-[-8px] z-10 bg-white px-1"><span className="text-[10px] text-[#5b7575]">{label}</span></div>
                  <input required type={type} className="w-full h-12 border border-[#e7e7e7] rounded-[8px] px-4 text-[14px] text-[#012730] outline-none focus:border-[#50ac40] mt-2" />
                </div>
              ))}
            </div>
            {[["Email","email"],["Phone","tel"],["Password","password"],["Confirm Password","password"]].map(([label, type]) => (
              <div key={label} className="relative">
                <div className="absolute left-5 top-[-8px] z-10 bg-white px-1"><span className="text-[10px] text-[#5b7575]">{label}</span></div>
                <input required type={type} className="w-full h-12 border border-[#e7e7e7] rounded-[8px] px-5 text-[14px] text-[#012730] outline-none focus:border-[#50ac40] mt-2" />
              </div>
            ))}
            <div>
              <div
                className="flex cursor-pointer select-none items-start gap-2"
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest("a")) return;
                  const next = !termsAccepted;
                  setTermsAccepted(next);
                  if (next) setTermsError("");
                }}
              >
                <Checkbox
                  id="signup-terms"
                  checked={termsAccepted}
                  onChange={(v) => {
                    setTermsAccepted(v);
                    if (v) setTermsError("");
                  }}
                />
                <span className="pt-2.5 text-[14px] text-[#5b7575]">
                  I agree to the{" "}
                  <a href="#" className="text-[#3fa8be] hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#3fa8be] hover:underline">
                    Privacy Policy
                  </a>
                </span>
              </div>
              {termsError && (
                <p className="text-[13px] text-[#d00416] mt-2 pl-[52px]">{termsError}</p>
              )}
            </div>
            <button type="submit" disabled={loading} className="w-full h-12 bg-[#50ac40] hover:bg-[#408a32] disabled:opacity-60 text-white font-semibold text-[16px] rounded-[10px] transition-colors">
              {loading ? "Creating Account…" : "Create Account"}
            </button>
            <div className="flex items-center gap-3"><div className="flex-1 h-px bg-[#e7e7e7]" /><span className="text-[13px] text-[#5b7575]">or</span><div className="flex-1 h-px bg-[#e7e7e7]" /></div>
            <button type="button" className="w-full h-12 border border-[#e7e7e7] hover:border-[#50ac40] text-[#012730] font-medium text-[15px] rounded-[10px] transition-colors">Continue with Google</button>
          </form>
        </div>
      </div>
    </div>
  );
}
