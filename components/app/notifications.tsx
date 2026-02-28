"use client"

import { useState } from "react"

interface NotificationsScreenProps {
  lang: "th" | "en"
}

const notifications = [
  { id: "1", type: "scan", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", vehicle: "Honda City", plate: "กทม 8812", location: "สุขุมวิท ซอย 23", time: "14:32", date: "today", dateTh: "วันนี้", dateEn: "Today", message: "โปรดเลื่อนรถ ฉันถูกขวาง", messageEn: "Please move your car, I'm blocked", read: false, resolved: false },
  { id: "2", type: "scan", reason: "lights", reasonTh: "ไฟเปิดทิ้งไว้", reasonEn: "Lights Left On", vehicle: "Honda City", plate: "กทม 8812", location: "อโศก", time: "11:15", date: "today", dateTh: "วันนี้", dateEn: "Today", message: "", messageEn: "", read: true, resolved: true },
  { id: "3", type: "scan", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", vehicle: "Honda Click 125", plate: "กทม 2219", location: "ทองหล่อ", time: "09:20", date: "yesterday", dateTh: "เมื่อวาน", dateEn: "Yesterday", message: "กรุณาเลื่อนจักรยานยนต์", messageEn: "Please move your motorcycle", read: true, resolved: true },
  { id: "4", type: "missed_call", reason: "missed_call", reasonTh: "สายที่ไม่ได้รับ", reasonEn: "Missed Call", vehicle: "Honda City", plate: "กทม 8812", location: "รัชดาภิเษก", time: "16:45", date: "yesterday", dateTh: "เมื่อวาน", dateEn: "Yesterday", message: "", messageEn: "", read: true, resolved: false },
]

const reasonIcons: Record<string, React.ReactNode> = {
  parking: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg>),
  lights: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></svg>),
  missed_call: (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.45-3.45"/><line x1="2" y1="2" x2="22" y2="22"/></svg>),
}

const reasonColors: Record<string, string> = {
  parking: "text-warning bg-warning-bg",
  lights: "text-info bg-info-bg",
  emergency: "text-destructive bg-[#FEF2F2] dark:bg-[#450A0A]",
  missed_call: "text-muted-foreground bg-muted",
}

export function NotificationsScreen({ lang }: NotificationsScreenProps) {
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all")
  const [selectedNotif, setSelectedNotif] = useState<string | null>(null)
  const [chatMsg, setChatMsg] = useState("")
  const [chatMessages, setChatMessages] = useState<{ from: "me" | "them", text: string }[]>([])
  const [calling, setCalling] = useState(false)

  const t = {
    title: lang === "th" ? "การแจ้งเตือน" : "Notifications",
    all: lang === "th" ? "ทั้งหมด" : "All",
    unread: lang === "th" ? "ยังไม่อ่าน" : "Unread",
    callBack: lang === "th" ? "โทรกลับ" : "Call Back",
    reply: lang === "th" ? "ตอบกลับ" : "Reply",
    resolve: lang === "th" ? "แก้ไขแล้ว" : "Mark Resolved",
    resolved: lang === "th" ? "แก้ไขแล้ว" : "Resolved",
    chatTitle: lang === "th" ? "แชทกับผู้สแกน" : "Chat with Scanner",
    typePlaceholder: lang === "th" ? "พิมพ์ข้อความ\u2026" : "Type a message\u2026",
    send: lang === "th" ? "ส่ง" : "Send",
    anonymous: lang === "th" ? "ไม่ระบุตัวตน" : "Anonymous",
    scanAlert: lang === "th" ? "มีคนสแกนรถของคุณ" : "Someone scanned your vehicle",
    back: lang === "th" ? "กลับ" : "Back",
    calling: lang === "th" ? "กำลังโทร\u2026" : "Calling\u2026",
  }

  const filtered = notifications.filter(n => activeTab === "all" || !n.read)
  const selected = notifications.find(n => n.id === selectedNotif)

  const sendMessage = () => {
    if (!chatMsg.trim()) return
    setChatMessages(prev => [...prev, { from: "me", text: chatMsg }])
    setChatMsg("")
    setTimeout(() => {
      setChatMessages(prev => [...prev, { from: "them", text: lang === "th" ? "โอเค กำลังมาแล้ว ขอบคุณ" : "OK, coming now. Thank you!" }])
    }, 1200)
  }

  const handleCallBack = () => {
    setCalling(true)
    setTimeout(() => setCalling(false), 3000)
  }

  if (selectedNotif && selected) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card sticky top-0">
          <button
            onClick={() => { setSelectedNotif(null); setChatMessages([]); setCalling(false) }}
            className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t.back}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <div>
            <h2 className="font-bold text-foreground text-sm">{t.chatTitle}</h2>
            <p className="text-xs text-muted-foreground">{t.anonymous} &bull; {selected.vehicle}</p>
          </div>
        </div>

        {/* Scan Alert Card */}
        <div className="mx-4 mt-4 mb-2 p-3.5 bg-card border border-border rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${reasonColors[selected.reason] || reasonColors.parking}`} aria-hidden="true">
              {reasonIcons[selected.reason] || reasonIcons.parking}
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">{lang === "th" ? selected.reasonTh : selected.reasonEn}</p>
              <p className="text-xs text-muted-foreground">{lang === "th" ? selected.dateTh : selected.dateEn} {selected.time} &bull; {selected.location}</p>
            </div>
          </div>
          {(selected.message || selected.messageEn) && (
            <div className="bg-muted rounded-lg px-3 py-2 text-xs text-foreground">
              &ldquo;{lang === "th" ? selected.message : selected.messageEn}&rdquo;
            </div>
          )}
        </div>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-3">
          {chatMessages.length === 0 && (
            <div className="text-center py-8">
              <p className="text-xs text-muted-foreground">{lang === "th" ? "เริ่มการสนทนา" : "Start the conversation"}</p>
            </div>
          )}
          {chatMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm ${
                msg.from === "me"
                  ? "bg-primary text-primary-foreground rounded-tr-sm"
                  : "bg-card border border-border text-foreground rounded-tl-sm"
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <div className="px-4 pt-2 flex gap-2">
          {calling ? (
            <div className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-primary text-primary-foreground rounded-xl text-xs font-semibold" role="status" aria-live="polite">
              <div className="w-3 h-3 rounded-full border-2 border-white/30 border-t-white animate-spin" aria-hidden="true"></div>
              {t.calling}
            </div>
          ) : (
            <button
              onClick={handleCallBack}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-primary text-primary-foreground rounded-xl text-xs font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.99 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.92 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              {t.callBack}
            </button>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-2 px-4 py-3">
          <label htmlFor="notif-chat-input" className="sr-only">{t.typePlaceholder}</label>
          <input
            id="notif-chat-input"
            value={chatMsg}
            onChange={(e) => setChatMsg(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t.typePlaceholder}
            name="message"
            autoComplete="off"
            className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-border bg-muted text-foreground text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:border-primary transition-colors"
          />
          <button
            onClick={sendMessage}
            disabled={!chatMsg.trim()}
            className="w-11 h-11 flex items-center justify-center bg-primary text-primary-foreground rounded-xl flex-shrink-0 disabled:opacity-50 disabled:pointer-events-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t.send}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      <div className="px-4 pt-4 pb-3 border-b border-border bg-card sticky top-0">
        <h1 className="text-xl font-bold text-foreground mb-3">{t.title}</h1>
        <div className="flex gap-2">
          {(["all", "unread"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                activeTab === tab ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {tab === "all" ? t.all : t.unread}
              {tab === "unread" && (
                <span className="ml-1.5 text-xs">({notifications.filter(n => !n.read).length})</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-3">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-sm text-muted-foreground">{lang === "th" ? "ไม่มีการแจ้งเตือนที่ยังไม่อ่าน" : "No unread notifications"}</p>
          </div>
        )}
        {filtered.map((notif) => (
          <button
            key={notif.id}
            onClick={() => setSelectedNotif(notif.id)}
            className={`w-full text-left p-4 rounded-2xl border transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
              !notif.read
                ? "bg-primary-subtle border-primary/20"
                : "bg-card border-border hover:border-primary/30"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${reasonColors[notif.reason] || reasonColors.parking}`} aria-hidden="true">
                {reasonIcons[notif.reason] || reasonIcons.parking}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {lang === "th" ? notif.reasonTh : notif.reasonEn}
                  </p>
                  <span className="text-[11px] text-muted-foreground flex-shrink-0">{lang === "th" ? notif.dateTh : notif.dateEn} {notif.time}</span>
                </div>
                <p className="text-xs text-muted-foreground">{notif.vehicle} &bull; {notif.location}</p>
                {(notif.message || notif.messageEn) && (
                  <p className="text-xs text-foreground mt-1.5 bg-muted/60 px-2.5 py-1.5 rounded-lg truncate">
                    &ldquo;{lang === "th" ? notif.message : notif.messageEn}&rdquo;
                  </p>
                )}
              </div>
              {!notif.read && (
                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-1.5" aria-hidden="true"></div>
              )}
            </div>
            {notif.resolved && (
              <div className="flex items-center gap-1.5 mt-2.5 ml-13">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-success" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <span className="text-[11px] text-success font-medium">{t.resolved}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
