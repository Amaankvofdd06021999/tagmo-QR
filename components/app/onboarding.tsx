"use client"

import { useState, type ReactNode } from "react"

interface OnboardingFlowProps {
  lang: "th" | "en"
  onComplete: () => void
}

export function OnboardingFlow({ lang, onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0)
  const [vehicleType, setVehicleType] = useState<string | null>(null)
  const [plate, setPlate] = useState("")
  const [nickname, setNickname] = useState("")
  const [tagChoice, setTagChoice] = useState<"free" | "physical" | null>(null)

  const steps = [
    "welcome",
    "signup",
    "vehicle",
    "qrtag",
    "notifications",
    "done",
  ]

  const currentStep = steps[step]
  const progress = (step / (steps.length - 1)) * 100

  const t = {
    next: lang === "th" ? "ถัดไป" : "Next",
    back: lang === "th" ? "ย้อนกลับ" : "Back",
    skip: lang === "th" ? "ข้าม" : "Skip",
    getStarted: lang === "th" ? "เริ่มต้นใช้งาน" : "Get Started",
    goToDashboard: lang === "th" ? "ไปยังหน้าหลัก" : "Go to Dashboard",
  }

  const vehicleTypes = [
    { id: "car", labelTh: "รถยนต์", labelEn: "Car", icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M19 17H5v-5l2-6h10l2 6v5z"/>
        <circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>
      </svg>
    )},
    { id: "motorbike", labelTh: "มอเตอร์ไซค์", labelEn: "Motorbike", icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
        <path d="M15 6H9l-2 7h10l-2-7z"/>
      </svg>
    )},
    { id: "pickup", labelTh: "กระบะ", labelEn: "Pickup", icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 17V7h11l3 5v5H3z"/><path d="M17 12h4v5h-4z"/>
        <circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>
      </svg>
    )},
    { id: "van", labelTh: "รถตู้", labelEn: "Van", icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 17H3a2 2 0 0 1-2-2V5h18v10a2 2 0 0 1-2 2h-1M16 17H8"/>
        <circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>
      </svg>
    )},
  ]

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Progress bar */}
      {step > 0 && step < steps.length - 1 && (
        <div className="px-4 pt-3 pb-0">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] text-muted-foreground">
              {lang === "th" ? `ขั้นตอน ${step} จาก ${steps.length - 2}` : `Step ${step} of ${steps.length - 2}`}
            </span>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto flex flex-col">
        {/* Welcome */}
        {currentStep === "welcome" && (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center mb-6 shadow-lg">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <path d="m9 12 2 2 4-4"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3 text-balance">
              {lang === "th" ? "ยินดีต้อนรับสู่ TagMo" : "Welcome to TagMo"}
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed text-balance mb-8">
              {lang === "th"
                ? "ปกป้องรถของคุณด้วย QR Code ให้คนอื่นติดต่อคุณได้ทันที โดยไม่รู้เบอร์โทรของคุณ"
                : "Protect your vehicle with a QR Code. Let anyone contact you instantly without knowing your phone number."}
            </p>
            <div className="space-y-3 w-full text-left mb-8">
              {[
                { icon: "🔒", th: "เบอร์โทรของคุณปลอดภัย", en: "Your number stays private" },
                { icon: "⚡", th: "รับแจ้งเตือนทาง LINE ทันที", en: "Get LINE notifications instantly" },
                { icon: "🚗", th: "จัดการรถได้หลายคัน", en: "Manage multiple vehicles" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium text-foreground">{lang === "th" ? item.th : item.en}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className="w-full py-4 bg-primary text-primary-foreground rounded-2xl text-base font-bold"
            >
              {t.getStarted}
            </button>
          </div>
        )}

        {/* Sign Up */}
        {currentStep === "signup" && (
          <div className="flex-1 flex flex-col px-6 pt-4">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {lang === "th" ? "สร้างบัญชีของคุณ" : "Create your account"}
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              {lang === "th" ? "เข้าสู่ระบบด้วย LINE เพื่อประสบการณ์ที่ดีที่สุด" : "Sign in with LINE for the best experience"}
            </p>

            {/* LINE button - Primary */}
            <button className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl mb-3 font-bold text-base" style={{ backgroundColor: "#06C755", color: "white" }}>
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629"/>
                </svg>
              </div>
              {lang === "th" ? "เข้าสู่ระบบด้วย LINE" : "Continue with LINE"}
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 h-px bg-border"></div>
              <span className="text-xs text-muted-foreground">{lang === "th" ? "หรือ" : "or"}</span>
              <div className="flex-1 h-px bg-border"></div>
            </div>

            {/* Phone */}
            <div className="mb-3">
              <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                {lang === "th" ? "เบอร์โทรศัพท์" : "Phone Number"}
              </label>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground flex-shrink-0">
                  <span>🇹🇭</span> +66
                </div>
                <input
                  type="tel"
                  placeholder={lang === "th" ? "08X XXX XXXX" : "08X XXX XXXX"}
                  className="flex-1 px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            {/* Google / Apple */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              <button className="flex items-center justify-center gap-2 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-muted border border-border rounded-xl text-sm font-medium text-foreground">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
                Apple
              </button>
            </div>

            <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
              {lang === "th" ? "โดยดำเนินการต่อ คุณยอมรับ" : "By continuing, you agree to our"}{" "}
              <span className="text-primary underline">{lang === "th" ? "เงื่อนไขการใช้งาน" : "Terms of Service"}</span>
              {" "}{lang === "th" ? "และ" : "and"}{" "}
              <span className="text-primary underline">{lang === "th" ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}</span>
            </p>
          </div>
        )}

        {/* Add Vehicle */}
        {currentStep === "vehicle" && (
          <div className="flex-1 flex flex-col px-6 pt-4">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {lang === "th" ? "เพิ่มยานพาหนะของคุณ" : "Add your vehicle"}
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              {lang === "th" ? "บอกเราเกี่ยวกับรถของคุณ" : "Tell us about your vehicle"}
            </p>

            <p className="text-xs font-semibold text-muted-foreground mb-2">{lang === "th" ? "ประเภทยานพาหนะ" : "Vehicle Type"}</p>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {vehicleTypes.map((v) => (
                <button
                  key={v.id}
                  onClick={() => setVehicleType(v.id)}
                  className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all ${
                    vehicleType === v.id ? "border-primary bg-primary-light text-primary" : "border-border bg-muted text-muted-foreground"
                  }`}
                >
                  {v.icon}
                  <span className="text-xs font-semibold">{lang === "th" ? v.labelTh : v.labelEn}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                  {lang === "th" ? "ทะเบียนรถ" : "License Plate"}
                  <span className="text-muted-foreground font-normal ml-1">({lang === "th" ? "ไม่บังคับ" : "optional"})</span>
                </label>
                <input
                  value={plate}
                  onChange={(e) => setPlate(e.target.value)}
                  placeholder={lang === "th" ? "กทม 1234" : "กทม 1234"}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">
                  {lang === "th" ? "ชื่อเรียกรถ" : "Vehicle Nickname"}
                </label>
                <input
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={lang === "th" ? "Honda City ของฉัน" : "My Honda City"}
                  className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* QR Tag */}
        {currentStep === "qrtag" && (
          <div className="flex-1 flex flex-col px-6 pt-4">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {lang === "th" ? "รับ QR Tag ของคุณ" : "Get your QR Tag"}
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              {lang === "th" ? "เลือกวิธีที่ต้องการ" : "Choose how you'd like to get started"}
            </p>

            <div className="space-y-3">
              <button
                onClick={() => setTagChoice("free")}
                className={`w-full p-4 rounded-2xl border transition-all text-left ${tagChoice === "free" ? "border-primary bg-primary-light" : "border-border bg-card"}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-foreground text-sm">{lang === "th" ? "QR ดิจิทัลฟรี" : "Free Digital QR"}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{lang === "th" ? "ดาวน์โหลดและปริ้นท์ได้ทันที" : "Download and print instantly"}</p>
                  </div>
                  <span className="text-lg font-bold text-success">฿0</span>
                </div>
                {tagChoice === "free" && <div className="text-xs text-primary font-semibold">{lang === "th" ? "เลือกแล้ว ✓" : "Selected ✓"}</div>}
              </button>

              <button
                onClick={() => setTagChoice("physical")}
                className={`w-full p-4 rounded-2xl border transition-all text-left ${tagChoice === "physical" ? "border-primary bg-primary-light" : "border-border bg-card"}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-bold text-foreground text-sm">{lang === "th" ? "แท็กฟิสิคัล" : "Physical Tag"}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{lang === "th" ? "แผ่นติดกระจก + NFC ทนทาน" : "Durable window cling + NFC"}</p>
                    <span className="text-[10px] font-bold text-primary bg-primary-light px-2 py-0.5 rounded-full mt-1 inline-block">{lang === "th" ? "แนะนำ" : "Recommended"}</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">฿149</span>
                </div>
                {tagChoice === "physical" && <div className="text-xs text-primary font-semibold">{lang === "th" ? "เลือกแล้ว ✓" : "Selected ✓"}</div>}
              </button>
            </div>
          </div>
        )}

        {/* Notifications */}
        {currentStep === "notifications" && (
          <div className="flex-1 flex flex-col px-6 pt-4">
            <h2 className="text-xl font-bold text-foreground mb-1">
              {lang === "th" ? "ตั้งค่าการแจ้งเตือน" : "Set up notifications"}
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              {lang === "th" ? "เชื่อมต่อ LINE เพื่อรับแจ้งเตือนทันที" : "Connect LINE to get instant notifications"}
            </p>
            <NotifConnectButtons lang={lang} />
          </div>
        )}

        {/* Done */}
        {currentStep === "done" && (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-24 h-24 rounded-3xl bg-success flex items-center justify-center mb-6 shadow-lg">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {lang === "th" ? "QR Tag ของคุณพร้อมใช้งาน!" : "Your QR Tag is Active!"}
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8 text-balance">
              {lang === "th"
                ? "ติด QR Tag บนกระจกรถของคุณ คนที่สแกนจะสามารถติดต่อคุณได้ทันที"
                : "Stick your QR Tag on your windshield. Anyone who scans it can contact you instantly."}
            </p>
            <div className="w-full space-y-3">
              <div className="flex items-center gap-3 p-3 bg-success-bg rounded-xl">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                <span className="text-sm text-foreground">{lang === "th" ? "บัญชีสร้างแล้ว" : "Account created"}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-success-bg rounded-xl">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                <span className="text-sm text-foreground">{lang === "th" ? "ยานพาหนะเพิ่มแล้ว" : "Vehicle added"}</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-success-bg rounded-xl">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                <span className="text-sm text-foreground">{lang === "th" ? "QR Tag ใช้งานได้แล้ว" : "QR Tag activated"}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="flex-shrink-0 px-6 pb-6 pt-2">
        {currentStep === "welcome" ? null : currentStep === "done" ? (
          <button onClick={onComplete} className="w-full py-4 bg-primary text-primary-foreground rounded-2xl text-base font-bold">
            {t.goToDashboard}
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={() => setStep(s => Math.max(0, s - 1))}
              className="flex-shrink-0 px-5 py-3.5 bg-muted text-foreground rounded-xl text-sm font-semibold"
            >
              {t.back}
            </button>
            <button
              onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))}
              className="flex-1 py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold"
            >
              {t.next}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function NotifConnectButtons({ lang }: { lang: "th" | "en" }) {
  const [lineConnected, setLineConnected] = useState(false)
  const [pushEnabled, setPushEnabled] = useState(false)

  return (
    <div className="space-y-3 mb-6">
      <div className="p-4 bg-card border border-border rounded-2xl flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#06C755] flex items-center justify-center flex-shrink-0" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755z"/>
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">LINE</p>
          <p className="text-xs text-muted-foreground">{lang === "th" ? "แนะนำสำหรับผู้ใช้ไทย" : "Recommended for Thai users"}</p>
        </div>
        {lineConnected ? (
          <div className="flex items-center gap-1 px-3 py-1.5 bg-success-bg rounded-lg" role="status">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span className="text-xs font-bold text-success">{lang === "th" ? "เชื่อมต่อแล้ว" : "Connected"}</span>
          </div>
        ) : (
          <button onClick={() => setLineConnected(true)} className="px-3 py-1.5 bg-[#06C755] text-white rounded-lg text-xs font-bold hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-ring">
            {lang === "th" ? "เชื่อมต่อ" : "Connect"}
          </button>
        )}
      </div>
      <div className="p-4 bg-card border border-border rounded-2xl flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
          </svg>
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">Push Notifications</p>
          <p className="text-xs text-muted-foreground">{lang === "th" ? "แจ้งเตือนทางแอป" : "In-app notifications"}</p>
        </div>
        {pushEnabled ? (
          <div className="flex items-center gap-1 px-3 py-1.5 bg-success-bg rounded-lg" role="status">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span className="text-xs font-bold text-success">{lang === "th" ? "เปิดแล้ว" : "Enabled"}</span>
          </div>
        ) : (
          <button onClick={() => setPushEnabled(true)} className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-ring">
            {lang === "th" ? "เปิดใช้งาน" : "Enable"}
          </button>
        )}
      </div>
    </div>
  )
}
