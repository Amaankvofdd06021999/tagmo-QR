"use client"

import { useState } from "react"

const mockVehicles = [
  { id: "1", name: "Honda City", plate: "กทม 8812", type: "car", status: "active", scans: 12, lastScan: "2 ชม. ที่แล้ว", tagId: "TM-Ab3xK9mP2qZ4" },
  { id: "2", name: "Honda Click 125", plate: "กทม 2219", type: "motorbike", status: "active", scans: 3, lastScan: "1 วัน ที่แล้ว", tagId: "TM-Cx7mR4kP9wY2" },
]

const mockScans = [
  { id: "1", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", time: "14:32", date: "วันนี้", dateEn: "Today", location: "สุขุมวิท ซอย 23", vehicle: "Honda City", resolved: true, message: "โปรดเลื่อนรถ ฉันถูกขวาง" },
  { id: "2", reason: "lights", reasonTh: "ไฟเปิด", reasonEn: "Lights On", time: "11:15", date: "วันนี้", dateEn: "Today", location: "อโศก", vehicle: "Honda City", resolved: false, message: "" },
  { id: "3", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", time: "09:20", date: "เมื่อวาน", dateEn: "Yesterday", location: "ทองหล่อ", vehicle: "Honda Click 125", resolved: true, message: "กรุณาเลื่อนจักรยานยนต์" },
]

interface DashboardScreenProps {
  lang: "th" | "en"
  onNavigate: (tab: any) => void
}

export function DashboardScreen({ lang, onNavigate }: DashboardScreenProps) {
  const t = {
    greeting: lang === "th" ? "สวัสดี, พลอย" : "Hello, Ploy",
    subtitle: lang === "th" ? "รถของคุณปลอดภัย" : "Your vehicles are protected",
    myVehicles: lang === "th" ? "ยานพาหนะของฉัน" : "My Vehicles",
    recentScans: lang === "th" ? "การสแกนล่าสุด" : "Recent Scans",
    viewAll: lang === "th" ? "ดูทั้งหมด" : "View All",
    active: lang === "th" ? "ใช้งาน" : "Active",
    scans: lang === "th" ? "ครั้ง" : "scans",
    totalScans: lang === "th" ? "การสแกนทั้งหมด" : "Total Scans",
    thisWeek: lang === "th" ? "สัปดาห์นี้" : "This Week",
    responseRate: lang === "th" ? "อัตราตอบสนอง" : "Response Rate",
    addVehicle: lang === "th" ? "เพิ่มยานพาหนะ" : "Add Vehicle",
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      {/* Header */}
      <div className="px-4 pt-4 pb-6 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-8 translate-x-8" aria-hidden="true"></div>
        <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/10 translate-y-6 -translate-x-4" aria-hidden="true"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/80 text-xs font-medium">{lang === "th" ? "ยินดีต้อนรับ" : "Welcome back"}</p>
              <h1 className="text-white text-xl font-bold">{t.greeting}</h1>
            </div>
            <button
              onClick={() => onNavigate("notifications")}
              className="relative w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors focus-visible:ring-2 focus-visible:ring-white"
              aria-label={lang === "th" ? "การแจ้งเตือน (2 รายการใหม่)" : "Notifications (2 new)"}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive flex items-center justify-center" aria-hidden="true">
                <span className="text-white text-[9px] font-bold">2</span>
              </div>
            </button>
          </div>
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: t.totalScans, value: "15" },
              { label: t.thisWeek, value: "4" },
              { label: t.responseRate, value: "100%" },
            ].map((stat, i) => (
              <div key={i} className="bg-white/15 rounded-xl px-3 py-2 text-center">
                <p className="text-white font-bold text-lg leading-none" style={{ fontVariantNumeric: "tabular-nums" }}>{stat.value}</p>
                <p className="text-white/70 text-[10px] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-5">
        {/* My Vehicles */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">{t.myVehicles}</h2>
            <button onClick={() => onNavigate("vehicles")} className="text-primary text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring rounded">{t.viewAll}</button>
          </div>
          <div className="space-y-2">
            {mockVehicles.map((v) => (
              <button
                key={v.id}
                onClick={() => onNavigate("vehicles")}
                className="w-full flex items-center gap-3 p-3.5 bg-card border border-border rounded-xl text-left hover:border-primary/40 transition-colors focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-light flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  {v.type === "car" ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
                      <path d="M19 17H5v-5l2-6h10l2 6v5z"/>
                      <circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>
                    </svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary">
                      <circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/>
                      <path d="M15 6H9l-2 7h10l-2-7z"/><path d="M9 6V3h6v3"/>
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground">{v.name}</p>
                  <p className="text-xs text-muted-foreground">{v.plate}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 justify-end mb-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true"></div>
                    <span className="text-xs text-success font-medium">{t.active}</span>
                  </div>
                  <p className="text-xs text-muted-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>{v.scans} {t.scans}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground ml-1 flex-shrink-0" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            ))}
            <button
              onClick={() => onNavigate("vehicles")}
              className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-border rounded-xl text-sm text-muted-foreground hover:border-primary hover:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
              {t.addVehicle}
            </button>
          </div>
        </div>

        {/* Recent Scans */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-foreground">{t.recentScans}</h2>
            <button onClick={() => onNavigate("notifications")} className="text-primary text-sm font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring rounded">{t.viewAll}</button>
          </div>
          <div className="space-y-2">
            {mockScans.map((scan) => (
              <ScanCard key={scan.id} scan={scan} lang={lang} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ScanCard({ scan, lang, onNavigate }: { scan: typeof mockScans[0], lang: "th" | "en", onNavigate: (tab: any) => void }) {
  const [calling, setCalling] = useState(false)
  const [replied, setReplied] = useState(false)

  const reasonColor = scan.reason === "parking" ? "text-warning bg-warning-bg" : scan.reason === "emergency" ? "text-destructive bg-[#FEF2F2]" : "text-info bg-info-bg"

  const handleCallBack = () => {
    setCalling(true)
    setTimeout(() => setCalling(false), 3000)
  }

  const handleReply = () => {
    onNavigate("notifications")
  }

  return (
    <div className="p-3.5 bg-card border border-border rounded-xl">
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${reasonColor}`} aria-hidden="true">
          {scan.reason === "parking" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg>
          )}
          {scan.reason === "lights" && (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></svg>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <p className="text-sm font-semibold text-foreground truncate">
              {lang === "th" ? scan.reasonTh : scan.reasonEn}
            </p>
            <span className="text-[11px] text-muted-foreground flex-shrink-0">{lang === "th" ? scan.date : scan.dateEn} {scan.time}</span>
          </div>
          <p className="text-xs text-muted-foreground">{scan.vehicle} &bull; {scan.location}</p>
          {scan.message && (
            <p className="text-xs text-foreground mt-1.5 bg-muted px-2.5 py-1.5 rounded-lg">&ldquo;{scan.message}&rdquo;</p>
          )}
        </div>
      </div>
      <div className="flex gap-2 mt-3">
        {calling ? (
          <div className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold" role="status" aria-live="polite">
            <div className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true"></div>
            {lang === "th" ? "กำลังโทร\u2026" : "Calling\u2026"}
          </div>
        ) : (
          <button
            onClick={handleCallBack}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            {lang === "th" ? "โทรกลับ" : "Call Back"}
          </button>
        )}
        {replied ? (
          <div className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-success-bg text-success rounded-lg text-xs font-semibold" role="status">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            {lang === "th" ? "ส่งแล้ว" : "Sent"}
          </div>
        ) : (
          <button
            onClick={handleReply}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-muted text-foreground rounded-lg text-xs font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            {lang === "th" ? "ตอบกลับ" : "Reply"}
          </button>
        )}
        {scan.resolved && (
          <div className="flex items-center gap-1 px-2.5 py-2 bg-success-bg rounded-lg">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span className="text-[11px] text-success font-semibold">{lang === "th" ? "แก้ไขแล้ว" : "Resolved"}</span>
          </div>
        )}
      </div>
    </div>
  )
}
