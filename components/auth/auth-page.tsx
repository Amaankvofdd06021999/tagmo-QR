"use client"

import { useState } from "react"

type AuthFlow = "qr-scan" | "new-user" | "existing-user"

interface AuthPageProps {
  lang: "th" | "en"
  onSelectFlow: (flow: AuthFlow) => void
  onBypass: (flow: AuthFlow) => void
}

export function AuthPage({ lang, onSelectFlow, onBypass }: AuthPageProps) {
  const [phone, setPhone] = useState("")
  const [showOTP, setShowOTP] = useState(false)
  const [otp, setOtp] = useState("")
  const [authMode, setAuthMode] = useState<"login" | "signup" | null>(null)

  const t = {
    tagline: lang === "th" ? "ติดต่อเจ้าของรถได้ทันที" : "Contact Any Vehicle Instantly",
    subtitle: lang === "th"
      ? "สแกน QR Tag เพื่อติดต่อเจ้าของรถ โดยไม่ต้องเห็นเบอร์โทร"
      : "Scan a QR Tag to reach the vehicle owner — no phone number exposed.",
    loginTitle: lang === "th" ? "เข้าสู่ระบบ" : "Sign In",
    signupTitle: lang === "th" ? "สร้างบัญชีใหม่" : "Create Account",
    phone: lang === "th" ? "เบอร์โทรศัพท์" : "Phone Number",
    phonePlaceholder: "08X XXX XXXX",
    sendOTP: lang === "th" ? "ส่งรหัส OTP" : "Send OTP",
    verifyOTP: lang === "th" ? "ยืนยัน OTP" : "Verify OTP",
    otpSent: lang === "th" ? "ส่งรหัส OTP ไปที่เบอร์ของคุณแล้ว" : "OTP sent to your number",
    otpPlaceholder: "------",
    resendOTP: lang === "th" ? "ส่งรหัสอีกครั้ง" : "Resend Code",
    continueWithLINE: lang === "th" ? "เข้าสู่ระบบด้วย LINE" : "Continue with LINE",
    continueWithGoogle: lang === "th" ? "เข้าสู่ระบบด้วย Google" : "Continue with Google",
    continueWithApple: lang === "th" ? "เข้าสู่ระบบด้วย Apple" : "Continue with Apple",
    or: lang === "th" ? "หรือ" : "or",
    noAccount: lang === "th" ? "ยังไม่มีบัญชี?" : "Don't have an account?",
    hasAccount: lang === "th" ? "มีบัญชีอยู่แล้ว?" : "Already have an account?",
    signup: lang === "th" ? "สมัครสมาชิก" : "Sign Up",
    login: lang === "th" ? "เข้าสู่ระบบ" : "Sign In",
    terms: lang === "th" ? "เงื่อนไขการใช้งาน" : "Terms of Service",
    privacy: lang === "th" ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy",
    agreeTo: lang === "th" ? "โดยดำเนินการต่อ คุณยอมรับ" : "By continuing, you agree to our",
    and: lang === "th" ? "และ" : "and",
    back: lang === "th" ? "ย้อนกลับ" : "Back",
    bypassTitle: lang === "th" ? "ดูตัวอย่างการใช้งาน" : "Preview User Flows",
    bypassSubtitle: lang === "th" ? "ลองสำรวจแต่ละรูปแบบการใช้งาน" : "Explore different user experiences",
    flowQR: lang === "th" ? "สแกน QR แล้ว" : "Scanned a QR",
    flowQRDesc: lang === "th" ? "ต้องการติดต่อเจ้าของรถ" : "Wants to reach vehicle owner",
    flowNew: lang === "th" ? "ผู้ใช้ใหม่" : "New User",
    flowNewDesc: lang === "th" ? "สมัครสมาชิกและตั้งค่ารถ" : "Register & set up vehicle",
    flowExisting: lang === "th" ? "เข้าสู่ระบบ" : "Existing User",
    flowExistingDesc: lang === "th" ? "จัดการรถและแท็กของฉัน" : "Manage my vehicles & tags",
  }

  // Login / Signup form
  if (authMode) {
    return (
      <div className="min-h-[100dvh] flex flex-col bg-background">
        {/* Header */}
        <header className="flex-shrink-0 px-4 pt-[env(safe-area-inset-top,12px)] pb-3">
          <button
            onClick={() => { setAuthMode(null); setShowOTP(false); setPhone(""); setOtp("") }}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring rounded-lg px-2 py-1.5 -ml-2 transition-colors"
            aria-label={t.back}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m15 18-6-6 6-6"/>
            </svg>
            {t.back}
          </button>
        </header>

        <main className="flex-1 flex flex-col px-6 pt-4 pb-8">
          {/* Title */}
          <h1 className="text-2xl font-bold text-foreground mb-1" style={{ textWrap: "balance" }}>
            {authMode === "login" ? t.loginTitle : t.signupTitle}
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            {authMode === "login"
              ? (lang === "th" ? "เข้าสู่ระบบเพื่อจัดการรถและแท็กของคุณ" : "Sign in to manage your vehicles & tags")
              : (lang === "th" ? "สร้างบัญชีเพื่อรับ QR Tag ฟรี" : "Create an account to get your free QR Tag")}
          </p>

          {/* LINE button */}
          <button
            onClick={() => onSelectFlow(authMode === "login" ? "existing-user" : "new-user")}
            className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl font-bold text-base text-white hover:opacity-90 active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            style={{ backgroundColor: "#06C755" }}
          >
            <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629"/>
              </svg>
            </div>
            {t.continueWithLINE}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5" role="separator">
            <div className="flex-1 h-px bg-border"></div>
            <span className="text-xs text-muted-foreground">{t.or}</span>
            <div className="flex-1 h-px bg-border"></div>
          </div>

          {/* Phone + OTP */}
          {!showOTP ? (
            <div>
              <label htmlFor="auth-phone" className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                {t.phone}
              </label>
              <div className="flex gap-2 mb-4">
                <div className="flex items-center gap-1.5 px-3 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground flex-shrink-0">
                  <span aria-hidden="true">🇹🇭</span>
                  <span>+66</span>
                </div>
                <input
                  id="auth-phone"
                  type="tel"
                  inputMode="numeric"
                  name="phone"
                  autoComplete="tel"
                  spellCheck={false}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="flex-1 min-w-0 px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary transition-colors"
                />
              </div>
              <button
                onClick={() => setShowOTP(true)}
                disabled={phone.length < 9}
                className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {t.sendOTP}
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-3 p-3 bg-success-bg rounded-xl" role="status" aria-live="polite">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success flex-shrink-0" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                <span className="text-xs text-success font-medium">{t.otpSent}</span>
              </div>
              <label htmlFor="auth-otp" className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                OTP
              </label>
              <input
                id="auth-otp"
                type="text"
                inputMode="numeric"
                name="otp"
                autoComplete="one-time-code"
                spellCheck={false}
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder={t.otpPlaceholder}
                className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground text-center tracking-[0.5em] font-mono placeholder:tracking-[0.3em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary transition-colors mb-3"
                autoFocus
              />
              <button
                onClick={() => onSelectFlow(authMode === "login" ? "existing-user" : "new-user")}
                disabled={otp.length < 6}
                className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 mb-3"
              >
                {t.verifyOTP}
              </button>
              <button
                onClick={() => setShowOTP(false)}
                className="w-full text-center text-xs text-primary font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring rounded-lg py-1"
              >
                {t.resendOTP}
              </button>
            </div>
          )}

          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => onSelectFlow(authMode === "login" ? "existing-user" : "new-user")}
              className="flex items-center justify-center gap-2 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground hover:bg-accent active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
              Google
            </button>
            <button
              onClick={() => onSelectFlow(authMode === "login" ? "existing-user" : "new-user")}
              className="flex items-center justify-center gap-2 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground hover:bg-accent active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Apple
            </button>
          </div>

          {/* Toggle login/signup */}
          <p className="text-center text-sm text-muted-foreground mt-8">
            {authMode === "login" ? t.noAccount : t.hasAccount}{" "}
            <button
              onClick={() => { setAuthMode(authMode === "login" ? "signup" : "login"); setShowOTP(false); setOtp("") }}
              className="text-primary font-semibold hover:underline focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              {authMode === "login" ? t.signup : t.login}
            </button>
          </p>

          {/* Terms */}
          <p className="text-[11px] text-muted-foreground text-center mt-4 leading-relaxed">
            {t.agreeTo}{" "}
            <span className="text-primary underline">{t.terms}</span>
            {" "}{t.and}{" "}
            <span className="text-primary underline">{t.privacy}</span>
          </p>
        </main>
      </div>
    )
  }

  // Landing / Flow selector
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background">
      {/* Hero */}
      <main className="flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6 pt-[env(safe-area-inset-top,24px)] pb-6 text-center">
          {/* Logo */}
          <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/25">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              <path d="m9 12 2 2 4-4"/>
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-2" style={{ textWrap: "balance" }}>
            TagMo
          </h1>
          <p className="text-lg font-medium text-primary mb-2" style={{ textWrap: "balance" }}>
            {t.tagline}
          </p>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed" style={{ textWrap: "pretty" }}>
            {t.subtitle}
          </p>
        </div>

        {/* Auth Actions */}
        <div className="px-6 pb-4 space-y-3">
          <button
            onClick={() => setAuthMode("signup")}
            className="w-full py-4 bg-primary text-primary-foreground rounded-2xl text-base font-bold hover:bg-primary-dark active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {lang === "th" ? "เริ่มต้นใช้งาน" : "Get Started"}
          </button>
          <button
            onClick={() => setAuthMode("login")}
            className="w-full py-4 bg-muted text-foreground rounded-2xl text-base font-semibold border border-border hover:bg-accent active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {t.loginTitle}
          </button>
        </div>

        {/* Bypass / Flow Preview Section */}
        <div className="px-6 pb-[env(safe-area-inset-bottom,24px)]">
          <div className="border-t border-border pt-5 pb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
              {t.bypassTitle}
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              {t.bypassSubtitle}
            </p>

            <div className="space-y-2">
              {/* QR Scan flow */}
              <button
                onClick={() => onBypass("qr-scan")}
                className="w-full flex items-center gap-3 p-3.5 bg-card border border-border rounded-xl text-left hover:border-primary/40 hover:bg-muted active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring group"
              >
                <div className="w-10 h-10 rounded-xl bg-warning-bg flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-warning">
                    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
                    <path d="M14 14h3v3h-3zM20 14v3h-3M14 20h3M20 20h0"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{t.flowQR}</p>
                  <p className="text-xs text-muted-foreground truncate">{t.flowQRDesc}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>

              {/* New user flow */}
              <button
                onClick={() => onBypass("new-user")}
                className="w-full flex items-center gap-3 p-3.5 bg-card border border-border rounded-xl text-left hover:border-primary/40 hover:bg-muted active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring group"
              >
                <div className="w-10 h-10 rounded-xl bg-success-bg flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-success">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{t.flowNew}</p>
                  <p className="text-xs text-muted-foreground truncate">{t.flowNewDesc}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>

              {/* Existing user flow */}
              <button
                onClick={() => onBypass("existing-user")}
                className="w-full flex items-center gap-3 p-3.5 bg-card border border-border rounded-xl text-left hover:border-primary/40 hover:bg-muted active:scale-[0.98] transition-all focus-visible:ring-2 focus-visible:ring-ring group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{t.flowExisting}</p>
                  <p className="text-xs text-muted-foreground truncate">{t.flowExistingDesc}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
