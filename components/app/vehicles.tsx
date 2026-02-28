"use client"

import { useState } from "react"

interface VehiclesScreenProps {
  lang: "th" | "en"
}

const vehicles = [
  { id: "1", name: "Honda City", nameTh: "ฮอนด้า ซิตี้", plate: "กทม 8812", type: "car", year: "2022", colorTh: "ขาว", colorEn: "White", status: "active", scans: 12, tagId: "TM-Ab3xK9mP2qZ4", insurance: "31 มี.ค. 2026", registration: "30 เม.ย. 2026" },
  { id: "2", name: "Honda Click 125", nameTh: "ฮอนด้า คลิก 125", plate: "กทม 2219", type: "motorbike", year: "2023", colorTh: "แดง", colorEn: "Red", status: "active", scans: 3, tagId: "TM-Cx7mR4kP9wY2", insurance: "15 ส.ค. 2026", registration: "20 ก.ย. 2026" },
]

const vehicleColors: Record<string, string> = { car: "#6C3AE0", motorbike: "#D97706" }

const mockScanHistory = [
  { id: "s1", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", time: "14:32", dateTh: "วันนี้", dateEn: "Today", location: "สุขุมวิท ซอย 23" },
  { id: "s2", reason: "lights", reasonTh: "ไฟเปิด", reasonEn: "Lights On", time: "11:15", dateTh: "วันนี้", dateEn: "Today", location: "อโศก" },
  { id: "s3", reason: "parking", reasonTh: "จอดขวางทาง", reasonEn: "Wrong Parking", time: "09:20", dateTh: "เมื่อวาน", dateEn: "Yesterday", location: "ทองหล่อ" },
]

export function VehiclesScreen({ lang }: VehiclesScreenProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null)
  const [showQR, setShowQR] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [showAddVehicle, setShowAddVehicle] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [shared, setShared] = useState(false)
  const [toggleStates, setToggleStates] = useState({ calls: true, messages: true, line: true })

  const t = {
    title: lang === "th" ? "ยานพาหนะของฉัน" : "My Vehicles",
    add: lang === "th" ? "เพิ่มรถ" : "Add Vehicle",
    active: lang === "th" ? "ใช้งาน" : "Active",
    scans: lang === "th" ? "การสแกน" : "Scans",
    tagId: lang === "th" ? "รหัสแท็ก" : "Tag ID",
    insurance: lang === "th" ? "ประกันภัย" : "Insurance",
    registration: lang === "th" ? "ทะเบียนรถ" : "Registration",
    viewQR: lang === "th" ? "ดู QR Code" : "View QR Code",
    settings: lang === "th" ? "ตั้งค่าแท็ก" : "Tag Settings",
    history: lang === "th" ? "ประวัติการสแกน" : "Scan History",
    back: lang === "th" ? "ย้อนกลับ" : "Back",
    expires: lang === "th" ? "หมดอายุ" : "Expires",
    tagActive: lang === "th" ? "แท็กใช้งานได้" : "Tag Active",
    callsEnabled: lang === "th" ? "เปิดรับสาย" : "Calls Enabled",
    msgEnabled: lang === "th" ? "เปิดรับข้อความ" : "Messages Enabled",
    download: lang === "th" ? "ดาวน์โหลด" : "Download",
    share: lang === "th" ? "แชร์" : "Share",
    downloaded: lang === "th" ? "ดาวน์โหลดแล้ว" : "Downloaded",
    shared: lang === "th" ? "แชร์แล้ว" : "Shared",
    addTitle: lang === "th" ? "เพิ่มยานพาหนะ" : "Add Vehicle",
    addDesc: lang === "th" ? "กรอกข้อมูลรถของคุณ" : "Enter your vehicle details",
    save: lang === "th" ? "บันทึก" : "Save",
    noHistory: lang === "th" ? "ยังไม่มีการสแกน" : "No scans yet",
  }

  const selected = vehicles.find(v => v.id === selectedVehicle)

  // Add Vehicle form
  if (showAddVehicle) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => setShowAddVehicle(false)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">{t.addTitle}</h2>
        </div>
        <AddVehicleForm lang={lang} onSave={() => setShowAddVehicle(false)} />
      </div>
    )
  }

  // Scan history view
  if (showHistory && selected) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => setShowHistory(false)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">{t.history} &mdash; {selected.name}</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
          {mockScanHistory.length === 0 ? (
            <p className="text-center text-sm text-muted-foreground py-12">{t.noHistory}</p>
          ) : mockScanHistory.map((scan) => (
            <div key={scan.id} className="p-3.5 bg-card border border-border rounded-xl flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${scan.reason === "parking" ? "text-warning bg-warning-bg" : "text-info bg-info-bg"}`} aria-hidden="true">
                {scan.reason === "parking" ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M9 17V8h4a3 3 0 0 1 0 6H9"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/></svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{lang === "th" ? scan.reasonTh : scan.reasonEn}</p>
                <p className="text-xs text-muted-foreground">{scan.location}</p>
              </div>
              <span className="text-[11px] text-muted-foreground flex-shrink-0">{lang === "th" ? scan.dateTh : scan.dateEn} {scan.time}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // QR Code view
  if (showQR && selected) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => { setShowQR(false); setDownloaded(false); setShared(false) }} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">QR Code</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-52 h-52 bg-white rounded-2xl p-3 shadow-lg border border-border mb-4">
            <div className="w-full h-full bg-neutral-900 rounded-xl flex items-center justify-center">
              <QRCodeSVG size={180} value={`https://tagmo.app/t/${selected.tagId}`} />
            </div>
          </div>
          <h3 className="font-bold text-foreground text-lg mb-1">{selected.name}</h3>
          <p className="text-muted-foreground text-sm mb-1">{selected.plate}</p>
          <p className="text-xs text-muted-foreground font-mono">{selected.tagId}</p>
          <div className="flex gap-3 mt-6 w-full">
            {downloaded ? (
              <div className="flex-1 flex items-center justify-center gap-2 py-3 bg-success-bg text-success rounded-xl text-sm font-semibold" role="status">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                {t.downloaded}
              </div>
            ) : (
              <button onClick={() => setDownloaded(true)} className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                {t.download}
              </button>
            )}
            {shared ? (
              <div className="flex-1 flex items-center justify-center gap-2 py-3 bg-success-bg text-success rounded-xl text-sm font-semibold" role="status">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                {t.shared}
              </div>
            ) : (
              <button onClick={() => setShared(true)} className="flex-1 flex items-center justify-center gap-2 py-3 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                {t.share}
              </button>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-4 leading-relaxed" style={{ textWrap: "pretty" }}>
            {lang === "th" ? "ติด QR Code นี้ที่กระจกรถของคุณ ใครก็ตามที่สแกนจะสามารถติดต่อคุณได้โดยไม่รู้เบอร์โทร" : "Stick this QR on your windshield. Anyone who scans it can contact you without knowing your phone number."}
          </p>
        </div>
      </div>
    )
  }

  // Vehicle detail view
  if (selectedVehicle && selected) {
    return (
      <div className="flex flex-col h-full bg-background overflow-y-auto">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card sticky top-0">
          <button onClick={() => setSelectedVehicle(null)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">{selected.name}</h2>
        </div>
        <div className="px-4 py-4 space-y-4">
          {/* Vehicle Card */}
          <div className="p-4 bg-card border border-border rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: vehicleColors[selected.type] + "22" }} aria-hidden="true">
                {selected.type === "car" ? (
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: vehicleColors[selected.type] }}><path d="M19 17H5v-5l2-6h10l2 6v5z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>
                ) : (
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: vehicleColors[selected.type] }}><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6H9l-2 7h10l-2-7z"/></svg>
                )}
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">{selected.name}</h3>
                <p className="text-muted-foreground text-sm">{selected.plate} &bull; {selected.year}</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true"></div>
                  <span className="text-xs text-success font-medium">{t.tagActive}</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-muted rounded-xl p-3 text-center">
                <p className="text-xl font-bold text-foreground" style={{ fontVariantNumeric: "tabular-nums" }}>{selected.scans}</p>
                <p className="text-xs text-muted-foreground">{t.scans}</p>
              </div>
              <div className="bg-muted rounded-xl p-3 text-center">
                <p className="text-xs font-mono font-medium text-foreground truncate">{selected.tagId}</p>
                <p className="text-xs text-muted-foreground mt-1">{t.tagId}</p>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <h3 className="font-semibold text-foreground text-sm mb-3">{lang === "th" ? "เอกสาร" : "Documents"}</h3>
            <div className="space-y-2">
              {[
                { label: t.insurance, date: selected.insurance, ok: true },
                { label: t.registration, date: selected.registration, ok: true },
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm text-foreground font-medium">{doc.label}</p>
                    <p className="text-xs text-muted-foreground">{t.expires} {doc.date}</p>
                  </div>
                  <div className={`px-2.5 py-1 rounded-full text-xs font-semibold ${doc.ok ? "bg-success-bg text-success" : "bg-warning-bg text-warning"}`}>
                    {doc.ok ? (lang === "th" ? "ปกติ" : "Valid") : (lang === "th" ? "ใกล้หมด" : "Expiring")}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Settings Toggles */}
          <div className="bg-card border border-border rounded-2xl p-4">
            <h3 className="font-semibold text-foreground text-sm mb-3">{t.settings}</h3>
            <div className="space-y-3">
              {[
                { key: "calls" as const, label: t.callsEnabled },
                { key: "messages" as const, label: t.msgEnabled },
                { key: "line" as const, label: lang === "th" ? "แจ้งเตือนผ่าน LINE" : "LINE Notifications" },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{item.label}</span>
                  <button
                    onClick={() => setToggleStates(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 focus-visible:ring-2 focus-visible:ring-ring ${toggleStates[item.key] ? "bg-primary" : "bg-neutral-300 dark:bg-neutral-600"}`}
                    role="switch"
                    aria-checked={toggleStates[item.key]}
                    aria-label={item.label}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${toggleStates[item.key] ? "translate-x-5" : "translate-x-0"}`}></div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setShowQR(true)} className="flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><rect x="8" y="8" width="8" height="8"/></svg>
              {t.viewQR}
            </button>
            <button onClick={() => setShowHistory(true)} className="flex items-center justify-center gap-2 py-3 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18"/></svg>
              {t.history}
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Vehicle list
  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      <div className="flex items-center justify-between px-4 py-4 border-b border-border bg-card sticky top-0">
        <h1 className="text-xl font-bold text-foreground">{t.title}</h1>
        <button onClick={() => setShowAddVehicle(true)} className="flex items-center gap-1.5 px-3 py-2 bg-primary text-primary-foreground rounded-xl text-xs font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
          {t.add}
        </button>
      </div>
      <div className="px-4 py-4 space-y-3">
        {vehicles.map((v) => (
          <button key={v.id} onClick={() => setSelectedVehicle(v.id)} className="w-full text-left p-4 bg-card border border-border rounded-2xl hover:border-primary/40 transition-colors focus-visible:ring-2 focus-visible:ring-ring">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: vehicleColors[v.type] + "22" }} aria-hidden="true">
                {v.type === "car" ? (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: vehicleColors[v.type] }}><path d="M19 17H5v-5l2-6h10l2 6v5z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>
                ) : (
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: vehicleColors[v.type] }}><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6H9l-2 7h10l-2-7z"/></svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground">{v.name}</p>
                <p className="text-xs text-muted-foreground">{v.plate}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  <div className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true"></div>
                  <span className="text-xs text-success font-medium">{t.active}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1" style={{ fontVariantNumeric: "tabular-nums" }}>{v.scans} {t.scans}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground ml-1 flex-shrink-0" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function AddVehicleForm({ lang, onSave }: { lang: "th" | "en", onSave: () => void }) {
  const [vehicleType, setVehicleType] = useState<string | null>(null)
  const [plate, setPlate] = useState("")
  const [nickname, setNickname] = useState("")
  const [saved, setSaved] = useState(false)

  const types = [
    { id: "car", labelTh: "รถยนต์", labelEn: "Car" },
    { id: "motorbike", labelTh: "มอเตอร์ไซค์", labelEn: "Motorbike" },
    { id: "pickup", labelTh: "กระบะ", labelEn: "Pickup" },
    { id: "van", labelTh: "รถตู้", labelEn: "Van" },
  ]

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => onSave(), 1500)
  }

  if (saved) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-2xl bg-success flex items-center justify-center mb-4" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h3 className="font-bold text-foreground text-lg mb-1">{lang === "th" ? "เพิ่มรถสำเร็จ!" : "Vehicle Added!"}</h3>
        <p className="text-sm text-muted-foreground">{lang === "th" ? "QR Tag จะถูกสร้างให้อัตโนมัติ" : "A QR Tag will be generated automatically"}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col px-6 pt-4 pb-6">
      <p className="text-sm text-muted-foreground mb-6">{lang === "th" ? "กรอกข้อมูลรถของคุณ" : "Enter your vehicle details"}</p>
      <p className="text-xs font-semibold text-muted-foreground mb-2">{lang === "th" ? "ประเภทยานพาหนะ" : "Vehicle Type"}</p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {types.map((v) => (
          <button key={v.id} onClick={() => setVehicleType(v.id)} className={`flex items-center justify-center gap-2 py-3 rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-ring ${vehicleType === v.id ? "border-primary bg-primary-light text-primary" : "border-border bg-muted text-muted-foreground"}`}>
            <span className="text-sm font-semibold">{lang === "th" ? v.labelTh : v.labelEn}</span>
          </button>
        ))}
      </div>
      <div className="space-y-3 mb-6">
        <div>
          <label htmlFor="add-plate" className="text-xs font-semibold text-muted-foreground mb-1.5 block">{lang === "th" ? "ทะเบียนรถ" : "License Plate"}</label>
          <input id="add-plate" value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="กทม 1234" name="plate" autoComplete="off" className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors" />
        </div>
        <div>
          <label htmlFor="add-nickname" className="text-xs font-semibold text-muted-foreground mb-1.5 block">{lang === "th" ? "ชื่อเรียกรถ" : "Nickname"}</label>
          <input id="add-nickname" value={nickname} onChange={(e) => setNickname(e.target.value)} placeholder={lang === "th" ? "Honda City ของฉัน" : "My Honda City"} name="nickname" autoComplete="off" className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors" />
        </div>
      </div>
      <div className="mt-auto">
        <button onClick={handleSave} disabled={!vehicleType} className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold disabled:opacity-50 disabled:pointer-events-none hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          {lang === "th" ? "บันทึก" : "Save Vehicle"}
        </button>
      </div>
    </div>
  )
}

function QRCodeSVG({ size, value }: { size: number, value: string }) {
  const cells = 21
  const cellSize = size / cells
  const pattern: boolean[][] = []
  for (let r = 0; r < cells; r++) {
    pattern[r] = []
    for (let c = 0; c < cells; c++) {
      const inFinder = (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7)
      if (inFinder) {
        const isOuter = r === 0 || r === 6 || r === cells-7 || r === cells-1 || c === 0 || c === 6 || c === cells-7 || c === cells-1 || (r >= cells-7 && (c === 0 || c === 6)) || (c < 7 && (r === cells-7 || r === cells-1))
        const isInner = (r >= 2 && r <= 4 && c >= 2 && c <= 4) || (r >= 2 && r <= 4 && c >= cells-5 && c <= cells-3) || (r >= cells-5 && r <= cells-3 && c >= 2 && c <= 4)
        pattern[r][c] = isOuter || isInner
      } else {
        const hash = (r * cells + c + value.charCodeAt(r % value.length)) % 7
        pattern[r][c] = hash < 3
      }
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="white" aria-label="QR Code" role="img">
      {pattern.flatMap((row, r) => row.map((cell, c) => cell ? <rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill="white" /> : null))}
    </svg>
  )
}
