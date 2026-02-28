"use client"

import { useState } from "react"

interface ScannerPageProps {
  lang: "th" | "en"
  onGetQR: () => void
  onBack?: () => void
}

const reasons = [
  {
    id: "parking",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9 17V8h4a3 3 0 0 1 0 6H9"/>
      </svg>
    ),
    labelTh: "จอดขวางทาง",
    labelEn: "Wrong Parking / Blocked",
    color: "text-warning",
    bg: "bg-warning-bg",
  },
  {
    id: "emergency",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
        <path d="M12 9v4M12 17h.01"/>
      </svg>
    ),
    labelTh: "เหตุฉุกเฉิน",
    labelEn: "Emergency",
    color: "text-destructive",
    bg: "bg-[var(--destructive-foreground)]/5 dark:bg-[#450A0A]",
  },
  {
    id: "lights",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
        <path d="M9 18h6M10 22h4"/>
      </svg>
    ),
    labelTh: "ไฟเปิด / กระจกเปิด",
    labelEn: "Lights On / Window Open",
    color: "text-info",
    bg: "bg-info-bg",
  },
  {
    id: "towing",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12l4 4v4"/>
        <circle cx="17" cy="17" r="3"/><circle cx="7" cy="17" r="3"/>
        <path d="m14 17-4-5"/>
      </svg>
    ),
    labelTh: "กำลังจะถูกลาก",
    labelEn: "About to be Towed",
    color: "text-destructive",
    bg: "bg-[#FEF2F2] dark:bg-[#450A0A]",
  },
  {
    id: "other",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>
      </svg>
    ),
    labelTh: "อื่นๆ",
    labelEn: "Other",
    color: "text-muted-foreground",
    bg: "bg-muted",
  },
]

export function ScannerPage({ lang, onGetQR, onBack }: ScannerPageProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null)
  const [showMessage, setShowMessage] = useState(false)
  const [message, setMessage] = useState("")
  const [callStarted, setCallStarted] = useState(false)
  const [messageSent, setMessageSent] = useState(false)
  const [lineOpened, setLineOpened] = useState(false)
  const [whatsappOpened, setWhatsappOpened] = useState(false)

  const t = {
    title: lang === "th" ? "ติดต่อเจ้าของรถ" : "Contact Vehicle Owner",
    subtitle: lang === "th" ? "เลือกเหตุผลที่ต้องการติดต่อ" : "Select a reason for contacting the owner",
    reasonTitle: lang === "th" ? "คุณต้องการติดต่อเพราะ..." : "Why are you contacting them?",
    callOwner: lang === "th" ? "โทรหาเจ้าของรถ" : "Call Owner",
    sendMessage: lang === "th" ? "ส่งข้อความ" : "Send Message",
    viaLINE: lang === "th" ? "ติดต่อผ่าน LINE" : "Contact via LINE",
    viaWhatsApp: lang === "th" ? "ติดต่อผ่าน WhatsApp" : "Contact via WhatsApp",
    anonymous: lang === "th" ? "การโทรนี้ไม่เปิดเผยตัวตน เบอร์โทรของคุณจะไม่ถูกเปิดเผย" : "This call is anonymous. Your number stays private.",
    getQR: lang === "th" ? "รับแท็ก QR ของคุณ — ปกป้องรถของคุณ" : "Get YOUR QR tag — protect your vehicle",
    getQRCTA: lang === "th" ? "รับแท็ก QR ของฉัน" : "Get My QR Tag",
    callConnecting: lang === "th" ? "กำลังเชื่อมต่อ..." : "Connecting\u2026",
    callConnected: lang === "th" ? "เชื่อมต่อแล้ว — กำลังโทร" : "Connected — Calling",
    messagePlaceholder: lang === "th" ? "พิมพ์ข้อความ\u2026" : "Type your message\u2026",
    sendBtn: lang === "th" ? "ส่ง" : "Send",
    messageSentText: lang === "th" ? "ส่งข้อความแล้ว เจ้าของรถจะได้รับแจ้งทาง LINE" : "Message sent! The owner will be notified via LINE.",
    vehicleType: lang === "th" ? "รถยนต์" : "Vehicle",
    tagId: "TM-Ab3xK9mP2qZ4",
    plate: lang === "th" ? "กทม 8812" : "กทม 8812",
    lineOpenedText: lang === "th" ? "เปิด LINE แล้ว — กำลังเชื่อมต่อกับเจ้าของรถ" : "LINE opened — connecting to vehicle owner",
    whatsappOpenedText: lang === "th" ? "เปิด WhatsApp แล้ว — กำลังเชื่อมต่อ" : "WhatsApp opened — connecting to owner",
    back: lang === "th" ? "กลับ" : "Back",
    endCall: lang === "th" ? "วางสาย" : "End Call",
  }

  const handleCall = () => {
    setCallStarted(true)
    // Simulate call connecting then connected
    setTimeout(() => {
      setCallStarted(false)
    }, 5000)
  }

  const handleSendMessage = () => {
    if (!message.trim()) return
    setMessageSent(true)
    setShowMessage(false)
    setMessage("")
  }

  const handleLINE = () => {
    setLineOpened(true)
    setTimeout(() => setLineOpened(false), 3000)
  }

  const handleWhatsApp = () => {
    setWhatsappOpened(true)
    setTimeout(() => setWhatsappOpened(false), 3000)
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      {/* Vehicle Header */}
      <div className="px-4 pt-3 pb-4 bg-card border-b border-border">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={t.back}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </button>
          )}
          <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center flex-shrink-0">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary" aria-hidden="true">
              <path d="M19 17H5v-5l2-6h10l2 6v5z"/>
              <circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>
              <path d="M5 12H3M21 12h-2"/>
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-bold text-foreground leading-tight">{t.title}</h1>
            <p className="text-xs text-muted-foreground mt-0.5">{t.plate} &bull; {t.tagId}</p>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 bg-success-bg rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-success status-pulse"></div>
            <span className="text-xs font-medium text-success">{lang === "th" ? "ใช้งาน" : "Active"}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-4">
        {/* Reason Selection */}
        <div>
          <p className="text-sm font-semibold text-foreground mb-3">{t.reasonTitle}</p>
          <div className="space-y-2">
            {reasons.map((reason) => (
              <button
                key={reason.id}
                onClick={() => setSelectedReason(reason.id)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border transition-colors text-left min-h-[56px] focus-visible:ring-2 focus-visible:ring-ring ${
                  selectedReason === reason.id
                    ? "border-primary bg-primary-light"
                    : "border-border bg-card hover:border-primary/40 hover:bg-muted"
                }`}
              >
                <div className={`${selectedReason === reason.id ? "text-primary" : reason.color}`} aria-hidden="true">
                  {reason.icon}
                </div>
                <span className={`text-sm font-medium ${selectedReason === reason.id ? "text-primary" : "text-foreground"}`}>
                  {lang === "th" ? reason.labelTh : reason.labelEn}
                </span>
                {selectedReason === reason.id && (
                  <div className="ml-auto" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <polyline points="20,6 9,17 4,12"/>
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Actions */}
        {selectedReason && (
          <div className="space-y-2 animate-in slide-in-from-bottom-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {lang === "th" ? "ติดต่อ" : "Contact"}
            </p>

            {/* Call Button */}
            {callStarted ? (
              <div className="flex flex-col items-center py-6 bg-primary rounded-2xl">
                <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-3 animate-pulse" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <p className="text-white font-semibold text-sm" role="status" aria-live="polite">{t.callConnecting}</p>
                <p className="text-white/60 text-xs mt-1">{lang === "th" ? "เบอร์โทรของคุณจะไม่ถูกแสดง" : "Your number is hidden"}</p>
                <button
                  onClick={() => setCallStarted(false)}
                  className="mt-4 px-6 py-2 bg-white/20 text-white rounded-full text-sm font-medium hover:bg-white/30 transition-colors focus-visible:ring-2 focus-visible:ring-white"
                >
                  {t.endCall}
                </button>
              </div>
            ) : (
              <button
                onClick={handleCall}
                className="w-full flex items-center gap-3 px-5 bg-primary text-primary-foreground rounded-2xl font-semibold text-base hover:bg-primary-dark active:scale-[0.98] transition-all h-14 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                {t.callOwner}
              </button>
            )}

            {/* Message Input */}
            {messageSent ? (
              <div className="flex items-center gap-3 px-4 py-3.5 bg-success-bg rounded-xl border border-success/20" role="status" aria-live="polite">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-success flex-shrink-0" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                <span className="text-sm text-success">{t.messageSentText}</span>
              </div>
            ) : showMessage ? (
              <div className="flex gap-2">
                <label htmlFor="scanner-message" className="sr-only">{t.sendMessage}</label>
                <input
                  id="scanner-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder={t.messagePlaceholder}
                  name="message"
                  autoComplete="off"
                  className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-border bg-muted text-foreground text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary transition-colors"
                  autoFocus
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="px-4 py-3 bg-primary text-primary-foreground rounded-xl font-medium text-sm disabled:opacity-50 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t.sendBtn}
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowMessage(true)}
                className="w-full flex items-center gap-3 px-5 bg-card text-foreground border border-border rounded-2xl font-medium text-sm hover:bg-muted active:scale-[0.98] transition-all h-[50px] focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                {t.sendMessage}
              </button>
            )}

            {/* LINE Button */}
            {lineOpened ? (
              <div className="flex items-center gap-3 px-4 py-3.5 bg-[#06C755]/10 rounded-xl border border-[#06C755]/30" role="status" aria-live="polite">
                <div className="w-5 h-5 rounded-md bg-[#06C755] flex items-center justify-center flex-shrink-0 animate-pulse" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755z"/></svg>
                </div>
                <span className="text-sm text-[#06C755] font-medium">{t.lineOpenedText}</span>
              </div>
            ) : (
              <button
                onClick={handleLINE}
                className="w-full flex items-center gap-3 px-5 bg-card text-foreground border border-border rounded-2xl font-medium text-sm hover:bg-muted active:scale-[0.98] transition-all h-[50px] focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="w-5 h-5 rounded-md bg-[#06C755] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.070 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/></svg>
                </div>
                {t.viaLINE}
              </button>
            )}

            {/* WhatsApp Button */}
            {whatsappOpened ? (
              <div className="flex items-center gap-3 px-4 py-3.5 bg-[#25D366]/10 rounded-xl border border-[#25D366]/30" role="status" aria-live="polite">
                <div className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0 animate-pulse" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                <span className="text-sm text-[#25D366] font-medium">{t.whatsappOpenedText}</span>
              </div>
            ) : (
              <button
                onClick={handleWhatsApp}
                className="w-full flex items-center gap-3 px-5 bg-card text-foreground border border-border rounded-2xl font-medium text-sm hover:bg-muted active:scale-[0.98] transition-all h-[50px] focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
                {t.viaWhatsApp}
              </button>
            )}
          </div>
        )}

        {/* Privacy Badge */}
        <div className="flex items-start gap-3 px-4 py-3.5 bg-primary-subtle border border-primary/20 rounded-xl">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
          <p className="text-xs text-foreground leading-relaxed">{t.anonymous}</p>
        </div>
      </div>

      {/* Marketing Banner */}
      <div className="flex-shrink-0 mx-4 mb-4 p-4 bg-card border border-border rounded-2xl">
        <p className="text-xs font-semibold text-foreground mb-1">{t.getQR}</p>
        <p className="text-xs text-muted-foreground mb-3">
          {lang === "th" ? "เพื่อปกป้องรถของคุณ ใน 2 นาที" : "Protect your vehicle in 2 minutes"}
        </p>
        <button
          onClick={onGetQR}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {t.getQRCTA}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
