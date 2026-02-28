"use client"

import { useState } from "react"

interface BuildingPortalProps {
  lang: "th" | "en"
  isDark: boolean
}

type PortalTab = "dashboard" | "vehicles" | "residents" | "logs" | "settings"

const t = {
  th: {
    title: "พอร์ทัลผู้จัดการอาคาร",
    subtitle: "ระบบจัดการรถยนต์และผู้อยู่อาศัย",
    dashboard: "ภาพรวม",
    vehicles: "รถยนต์",
    residents: "ผู้อยู่อาศัย",
    logs: "ประวัติ",
    settings: "ตั้งค่า",
    totalVehicles: "รถทั้งหมด",
    activeToday: "ใช้งานวันนี้",
    incidents: "เหตุการณ์",
    residents_count: "ผู้อยู่อาศัย",
    recentActivity: "กิจกรรมล่าสุด",
    vehiclesList: "รายการรถยนต์",
    plate: "ทะเบียน",
    owner: "เจ้าของ",
    unit: "ห้อง",
    status: "สถานะ",
    active: "ใช้งาน",
    inactive: "ไม่ใช้งาน",
    addVehicle: "เพิ่มรถ",
    exportCSV: "ส่งออก CSV",
    searchPlaceholder: "ค้นหาทะเบียน, ชื่อ, ห้อง...",
    scanTime: "เวลาสแกน",
    reason: "เหตุผล",
    contact: "ติดต่อ",
    blocked: "จอดขวาง",
    accident: "อุบัติเหตุ",
    emergency: "ฉุกเฉิน",
    parcel: "พัสดุ",
    other: "อื่นๆ",
    building: "อาคาร",
    noData: "ไม่มีข้อมูล",
    filter: "กรอง",
    all: "ทั้งหมด",
    today: "วันนี้",
    week: "สัปดาห์นี้",
    month: "เดือนนี้",
    name: "ชื่อ",
    tagStatus: "สถานะแท็ก",
    registered: "ลงทะเบียนแล้ว",
    unregistered: "ยังไม่ลงทะเบียน",
    alertSettings: "การแจ้งเตือน",
    lineNotify: "LINE Notify",
    emailAlert: "อีเมลแจ้งเตือน",
    enabled: "เปิดใช้งาน",
    disabled: "ปิดใช้งาน",
    scanLogs: "ประวัติการสแกน",
    totalScans: "การสแกนทั้งหมด",
    avgPerDay: "เฉลี่ยต่อวัน",
    topReason: "เหตุผลหลัก",
  },
  en: {
    title: "Building Management Portal",
    subtitle: "Vehicle & Resident Management System",
    dashboard: "Dashboard",
    vehicles: "Vehicles",
    residents: "Residents",
    logs: "Logs",
    settings: "Settings",
    totalVehicles: "Total Vehicles",
    activeToday: "Active Today",
    incidents: "Incidents",
    residents_count: "Residents",
    recentActivity: "Recent Activity",
    vehiclesList: "Vehicles List",
    plate: "Plate",
    owner: "Owner",
    unit: "Unit",
    status: "Status",
    active: "Active",
    inactive: "Inactive",
    addVehicle: "Add Vehicle",
    exportCSV: "Export CSV",
    searchPlaceholder: "Search plate, name, unit...",
    scanTime: "Scan Time",
    reason: "Reason",
    contact: "Contact",
    blocked: "Blocking",
    accident: "Accident",
    emergency: "Emergency",
    parcel: "Parcel",
    other: "Other",
    building: "Building",
    noData: "No data",
    filter: "Filter",
    all: "All",
    today: "Today",
    week: "This Week",
    month: "This Month",
    name: "Name",
    tagStatus: "Tag Status",
    registered: "Registered",
    unregistered: "Unregistered",
    alertSettings: "Alert Settings",
    lineNotify: "LINE Notify",
    emailAlert: "Email Alerts",
    enabled: "Enabled",
    disabled: "Disabled",
    scanLogs: "Scan Logs",
    totalScans: "Total Scans",
    avgPerDay: "Avg / Day",
    topReason: "Top Reason",
  },
}

const mockVehicles = [
  { plate: "กข-1234", owner: "สมชาย ใจดี", unit: "A101", type: "car", tag: "registered", status: "active", scans: 12 },
  { plate: "งจ-5678", owner: "Nattapon K.", unit: "B203", type: "car", tag: "registered", status: "active", scans: 5 },
  { plate: "ขค-9012", owner: "สุดา พรมมา", unit: "C304", type: "motorcycle", tag: "unregistered", status: "inactive", scans: 0 },
  { plate: "ดต-3456", owner: "James W.", unit: "A202", type: "car", tag: "registered", status: "active", scans: 8 },
  { plate: "ถท-7890", owner: "กมล ศรีวงศ์", unit: "D105", type: "motorcycle", tag: "registered", status: "active", scans: 3 },
  { plate: "นบ-2468", owner: "Maria S.", unit: "B401", type: "car", tag: "unregistered", status: "inactive", scans: 0 },
]

const mockLogs = [
  { time: "14:32", plate: "กข-1234", unit: "A101", reason: "blocked", resolved: true },
  { time: "13:15", plate: "งจ-5678", unit: "B203", reason: "parcel", resolved: true },
  { time: "11:47", plate: "ดต-3456", unit: "A202", reason: "blocked", resolved: false },
  { time: "10:22", plate: "กข-1234", unit: "A101", reason: "other", resolved: true },
  { time: "09:05", plate: "ถท-7890", unit: "D105", reason: "accident", resolved: true },
  { time: "08:41", plate: "งจ-5678", unit: "B203", reason: "emergency", resolved: true },
]

const reasonColors: Record<string, string> = {
  blocked: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  accident: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  emergency: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  parcel: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  other: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
}

export function BuildingPortal({ lang, isDark }: BuildingPortalProps) {
  const [activeTab, setActiveTab] = useState<PortalTab>("dashboard")
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all")
  const [timeFilter, setTimeFilter] = useState<"today" | "week" | "month">("today")
  const txt = t[lang]

  const filteredVehicles = mockVehicles.filter((v) => {
    const q = search.toLowerCase()
    const matchSearch = v.plate.toLowerCase().includes(q) || v.owner.toLowerCase().includes(q) || v.unit.toLowerCase().includes(q)
    const matchStatus = filterStatus === "all" || v.status === filterStatus
    return matchSearch && matchStatus
  })

  return (
    <div className="bg-background min-h-screen">
      {/* Portal Header */}
      <div className="bg-primary px-6 py-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
            </div>
            <div>
              <h1 className="text-white font-bold text-xl">{txt.title}</h1>
              <p className="text-white/70 text-sm">{txt.subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 flex gap-1 overflow-x-auto py-2">
          {(["dashboard", "vehicles", "residents", "logs", "settings"] as PortalTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {txt[tab as keyof typeof txt] as string}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: txt.totalVehicles, value: "24", icon: "🚗", color: "bg-primary/10 text-primary" },
                { label: txt.activeToday, value: "18", icon: "✅", color: "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400" },
                { label: txt.incidents, value: "3", icon: "⚠️", color: "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400" },
                { label: txt.residents_count, value: "86", icon: "👥", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400" },
              ].map((stat) => (
                <div key={stat.label} className="bg-card border border-border rounded-2xl p-4">
                  <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-xl mb-3`}>
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Time filter */}
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">{txt.recentActivity}</h2>
              <div className="flex gap-1 bg-muted rounded-lg p-1">
                {(["today", "week", "month"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setTimeFilter(f)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                      timeFilter === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                    }`}
                  >
                    {txt[f] as string}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden">
              {mockLogs.map((log, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3">
                  <div className="text-xs font-mono text-muted-foreground w-12 flex-shrink-0">{log.time}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-foreground">{log.plate}</span>
                      <span className="text-xs text-muted-foreground">{lang === "th" ? "ห้อง" : "Unit"} {log.unit}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${reasonColors[log.reason]}`}>
                        {txt[log.reason as keyof typeof txt] as string}
                      </span>
                    </div>
                  </div>
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${log.resolved ? "bg-green-500" : "bg-amber-500"}`} />
                </div>
              ))}
            </div>

            {/* Scan Summary Card */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: txt.totalScans, value: "142" },
                { label: txt.avgPerDay, value: "4.7" },
                { label: txt.topReason, value: lang === "th" ? "จอดขวาง" : "Blocking" },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-2xl p-4 text-center">
                  <div className="text-xl font-bold text-primary">{s.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VEHICLES TAB */}
        {activeTab === "vehicles" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  type="text"
                  placeholder={txt.searchPlaceholder}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="flex gap-2">
                <div className="flex gap-1 bg-muted rounded-lg p-1">
                  {(["all", "active", "inactive"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilterStatus(f)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                        filterStatus === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                      }`}
                    >
                      {f === "all" ? txt.all : f === "active" ? txt.active : txt.inactive}
                    </button>
                  ))}
                </div>
                <button className="flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 5v14M5 12h14"/>
                  </svg>
                  <span className="hidden sm:inline">{txt.addVehicle}</span>
                </button>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left px-4 py-3 text-muted-foreground font-medium">{txt.plate}</th>
                      <th className="text-left px-4 py-3 text-muted-foreground font-medium">{txt.owner}</th>
                      <th className="text-left px-4 py-3 text-muted-foreground font-medium">{txt.unit}</th>
                      <th className="text-left px-4 py-3 text-muted-foreground font-medium">{txt.tagStatus}</th>
                      <th className="text-left px-4 py-3 text-muted-foreground font-medium">{txt.status}</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-medium">QR Scans</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredVehicles.map((v, i) => (
                      <tr key={i} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 font-mono font-semibold text-foreground">{v.plate}</td>
                        <td className="px-4 py-3 text-foreground">{v.owner}</td>
                        <td className="px-4 py-3 text-muted-foreground">{v.unit}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            v.tag === "registered"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {v.tag === "registered" ? txt.registered : txt.unregistered}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            v.status === "active"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {v.status === "active" ? txt.active : txt.inactive}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">{v.scans}</td>
                      </tr>
                    ))}
                    {filteredVehicles.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center py-10 text-muted-foreground">{txt.noData}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end">
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-muted-foreground hover:bg-muted transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                {txt.exportCSV}
              </button>
            </div>
          </div>
        )}

        {/* RESIDENTS TAB */}
        {activeTab === "residents" && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {mockVehicles.map((v, i) => (
                <div key={i} className="bg-card border border-border rounded-2xl p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {v.owner.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-foreground text-sm">{v.owner}</div>
                      <div className="text-xs text-muted-foreground">{lang === "th" ? "ห้อง" : "Unit"} {v.unit}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs bg-muted px-2 py-1 rounded-md text-foreground">{v.plate}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      v.tag === "registered"
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {v.tag === "registered" ? txt.registered : txt.unregistered}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LOGS TAB */}
        {activeTab === "logs" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground">{txt.scanLogs}</h2>
              <div className="flex gap-1 bg-muted rounded-lg p-1">
                {(["today", "week", "month"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setTimeFilter(f)}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                      timeFilter === f ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
                    }`}
                  >
                    {txt[f] as string}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden">
              {mockLogs.map((log, i) => (
                <div key={i} className="flex items-center gap-4 px-4 py-3.5">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted-foreground">
                      <rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="16" y="3" width="5" height="5" rx="0.5"/>
                      <rect x="3" y="16" width="5" height="5" rx="0.5"/><path d="M21 16h-3a2 2 0 0 0-2 2v3M14 14h.01M14 21h.01M21 14h.01"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-sm text-foreground">{log.plate}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${reasonColors[log.reason]}`}>
                        {txt[log.reason as keyof typeof txt] as string}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {lang === "th" ? "ห้อง" : "Unit"} {log.unit} • {log.time}
                    </div>
                  </div>
                  <div className={`text-xs px-2 py-1 rounded-lg font-medium flex-shrink-0 ${
                    log.resolved
                      ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                      : "bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
                  }`}>
                    {log.resolved ? (lang === "th" ? "แก้ไขแล้ว" : "Resolved") : (lang === "th" ? "รอดำเนินการ" : "Pending")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === "settings" && (
          <div className="space-y-4 max-w-lg">
            <h2 className="font-semibold text-foreground">{txt.alertSettings}</h2>
            {[
              { label: txt.lineNotify, desc: lang === "th" ? "รับแจ้งเตือนผ่าน LINE ทันที" : "Receive instant LINE notifications", enabled: true },
              { label: txt.emailAlert, desc: lang === "th" ? "สรุปรายงานประจำวัน" : "Daily summary report via email", enabled: false },
              { label: lang === "th" ? "แจ้งเตือนฉุกเฉิน" : "Emergency Alerts", desc: lang === "th" ? "การแจ้งเตือนเหตุฉุกเฉินทันที" : "Instant emergency incident alerts", enabled: true },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-foreground text-sm">{item.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                </div>
                <div className={`w-11 h-6 rounded-full transition-colors flex-shrink-0 cursor-pointer relative ${item.enabled ? "bg-primary" : "bg-muted"}`}>
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${item.enabled ? "translate-x-6" : "translate-x-1"}`} />
                </div>
              </div>
            ))}

            <h2 className="font-semibold text-foreground pt-2">{lang === "th" ? "ข้อมูลอาคาร" : "Building Info"}</h2>
            {[
              { label: lang === "th" ? "ชื่ออาคาร" : "Building Name", value: "Lumpini Park Rama 9" },
              { label: lang === "th" ? "จำนวนชั้น" : "Floors", value: "28" },
              { label: lang === "th" ? "จำนวนห้อง" : "Units", value: "486" },
              { label: lang === "th" ? "ที่จอดรถ" : "Parking Spots", value: "320" },
            ].map((item, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
                <span className="text-muted-foreground text-sm">{item.label}</span>
                <span className="font-medium text-foreground text-sm">{item.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
