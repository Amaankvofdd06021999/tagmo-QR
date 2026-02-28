"use client"

import { useState } from "react"

interface SettingsScreenProps {
  lang: "th" | "en"
  isDark: boolean
  onToggleDark: () => void
  onNavigate: (mode: string) => void
  onToggleLang?: () => void
}

export function SettingsScreen({ lang, isDark, onToggleDark, onNavigate, onToggleLang }: SettingsScreenProps) {
  const [lineConnected, setLineConnected] = useState(true)
  const [whatsappConnected, setWhatsappConnected] = useState(false)
  const [pushEnabled, setPushEnabled] = useState(true)
  const [smsEnabled, setSmsEnabled] = useState(false)
  const [showSheet, setShowSheet] = useState<string | null>(null)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [editingProfile, setEditingProfile] = useState(false)
  const [profileName, setProfileName] = useState(lang === "th" ? "พลอย สุขใจ" : "Ploy Sukjai")
  const [profileSaved, setProfileSaved] = useState(false)

  const t = {
    title: lang === "th" ? "ตั้งค่า" : "Settings",
    profile: lang === "th" ? "โปรไฟล์" : "Profile",
    name: lang === "th" ? "พลอย สุขใจ" : "Ploy Sukjai",
    phone: "+66 81 234 5678",
    plan: lang === "th" ? "แผน Basic Tag" : "Basic Tag Plan",
    notifications: lang === "th" ? "การแจ้งเตือน" : "Notifications",
    lineNotif: lang === "th" ? "LINE แจ้งเตือน" : "LINE Notifications",
    waNotif: lang === "th" ? "WhatsApp แจ้งเตือน" : "WhatsApp Notifications",
    pushNotif: "Push Notifications",
    smsNotif: lang === "th" ? "SMS สำรอง" : "SMS Fallback",
    connected: lang === "th" ? "เชื่อมต่อแล้ว" : "Connected",
    notConnected: lang === "th" ? "ยังไม่เชื่อมต่อ" : "Not Connected",
    connect: lang === "th" ? "เชื่อมต่อ" : "Connect",
    privacy: lang === "th" ? "ความเป็นส่วนตัว" : "Privacy",
    autoReply: lang === "th" ? "ข้อความตอบกลับอัตโนมัติ" : "Auto-Reply Message",
    blockList: lang === "th" ? "รายการบล็อก" : "Block List",
    appearance: lang === "th" ? "การแสดงผล" : "Appearance",
    darkMode: lang === "th" ? "โหมดมืด" : "Dark Mode",
    language: lang === "th" ? "ภาษา" : "Language",
    account: lang === "th" ? "บัญชี" : "Account",
    changePhone: lang === "th" ? "เปลี่ยนเบอร์โทร" : "Change Phone Number",
    exportData: lang === "th" ? "ส่งออกข้อมูลของฉัน (PDPA)" : "Export My Data (PDPA)",
    deleteAccount: lang === "th" ? "ลบบัญชี (PDPA)" : "Delete Account (PDPA)",
    help: lang === "th" ? "ช่วยเหลือ & สนับสนุน" : "Help & Support",
    premium: lang === "th" ? "อัปเกรดเป็น Premium" : "Upgrade to Premium",
    premiumDesc: lang === "th" ? "วิดีโอคอล \u2022 ดูสถิติ \u2022 รถ 5 คัน" : "Video calls \u2022 Analytics \u2022 5 vehicles",
    logout: lang === "th" ? "ออกจากระบบ" : "Log Out",
    back: lang === "th" ? "กลับ" : "Back",
    close: lang === "th" ? "ปิด" : "Close",
    save: lang === "th" ? "บันทึก" : "Save",
    saved: lang === "th" ? "บันทึกแล้ว!" : "Saved!",
    comingSoon: lang === "th" ? "เร็วๆ นี้" : "Coming Soon",
    deleteConfirm: lang === "th" ? "คุณแน่ใจหรือไม่ว่าต้องการลบบัญชี? การดำเนินการนี้ไม่สามารถย้อนกลับได้" : "Are you sure you want to delete your account? This action cannot be undone.",
    cancel: lang === "th" ? "ยกเลิก" : "Cancel",
    confirmDeleteBtn: lang === "th" ? "ลบบัญชี" : "Delete Account",
    exportStarted: lang === "th" ? "กำลังเตรียมข้อมูล \u2014 จะส่งทางอีเมล" : "Preparing data \u2014 will be sent via email",
  }

  // Edit Profile view
  if (editingProfile) {
    return (
      <div className="flex-1 overflow-y-auto bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card sticky top-0">
          <button onClick={() => { setEditingProfile(false); setProfileSaved(false) }} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">{t.profile}</h2>
        </div>
        <div className="px-6 py-6 space-y-4">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-3xl font-bold">{profileName.charAt(0)}</span>
            </div>
          </div>
          <div>
            <label htmlFor="profile-name" className="text-xs font-semibold text-muted-foreground mb-1.5 block">{lang === "th" ? "ชื่อ" : "Name"}</label>
            <input id="profile-name" value={profileName} onChange={(e) => setProfileName(e.target.value)} name="name" autoComplete="name" className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors" />
          </div>
          <div>
            <label className="text-xs font-semibold text-muted-foreground mb-1.5 block">{lang === "th" ? "เบอร์โทร" : "Phone"}</label>
            <div className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-sm text-muted-foreground">{t.phone}</div>
          </div>
          {profileSaved ? (
            <div className="w-full py-3.5 bg-success-bg text-success rounded-xl text-sm font-bold text-center" role="status" aria-live="polite">{t.saved}</div>
          ) : (
            <button onClick={() => setProfileSaved(true)} className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">{t.save}</button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      {/* Header */}
      <div className="px-4 pt-4 pb-4 bg-card border-b border-border sticky top-0">
        <h1 className="text-xl font-bold text-foreground">{t.title}</h1>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Profile Card */}
        <div className="bg-card border border-border rounded-2xl p-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center flex-shrink-0" aria-hidden="true">
              <span className="text-white text-xl font-bold">{profileName.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-foreground text-base">{profileName}</p>
              <p className="text-muted-foreground text-sm">{t.phone}</p>
              <span className="text-xs font-medium text-primary bg-primary-light px-2 py-0.5 rounded-full mt-1 inline-block">{t.plan}</span>
            </div>
            <button onClick={() => setEditingProfile(true)} className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={lang === "th" ? "แก้ไขโปรไฟล์" : "Edit profile"}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
          </div>
        </div>

        {/* Premium Upgrade */}
        <button onClick={() => setShowSheet("premium")} className="w-full bg-primary rounded-2xl p-4 relative overflow-hidden text-left hover:opacity-95 transition-opacity focus-visible:ring-2 focus-visible:ring-ring">
          <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-4 translate-x-4" aria-hidden="true"></div>
          <div className="relative">
            <p className="font-bold text-white text-sm mb-0.5">{t.premium}</p>
            <p className="text-white/80 text-xs mb-3">{t.premiumDesc}</p>
            <span className="px-4 py-2 bg-white text-primary rounded-xl text-sm font-bold inline-block">
              {lang === "th" ? "฿99/เดือน" : "฿99/month"}
            </span>
          </div>
        </button>

        {/* Notifications */}
        <SettingsSection title={t.notifications}>
          <SettingRowToggle label={t.lineNotif} value={lineConnected} onChange={setLineConnected} badge={lineConnected ? <span className="text-[10px] text-success font-semibold">{t.connected}</span> : null} icon={<div className="w-7 h-7 rounded-lg bg-[#06C755] flex items-center justify-center" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755z"/></svg></div>} />
          <SettingRowToggle label={t.waNotif} value={whatsappConnected} onChange={setWhatsappConnected} badge={!whatsappConnected ? <button onClick={() => setWhatsappConnected(true)} className="text-[10px] text-primary font-semibold hover:underline">{t.connect}</button> : <span className="text-[10px] text-success font-semibold">{t.connected}</span>} icon={<div className="w-7 h-7 rounded-lg bg-[#25D366] flex items-center justify-center" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></div>} />
          <SettingRowToggle label={t.pushNotif} value={pushEnabled} onChange={setPushEnabled} />
          <SettingRowToggle label={t.smsNotif} value={smsEnabled} onChange={setSmsEnabled} />
        </SettingsSection>

        {/* Appearance */}
        <SettingsSection title={t.appearance}>
          <SettingRowToggle label={t.darkMode} value={isDark} onChange={onToggleDark} />
          <SettingRowNav label={t.language} value={lang === "th" ? "ไทย" : "English"} onClick={onToggleLang} />
        </SettingsSection>

        {/* Privacy */}
        <SettingsSection title={t.privacy}>
          <SettingRowNav label={t.autoReply} onClick={() => setShowSheet("auto-reply")} />
          <SettingRowNav label={t.blockList} onClick={() => setShowSheet("block-list")} />
        </SettingsSection>

        {/* Account */}
        <SettingsSection title={t.account}>
          <SettingRowNav label={t.changePhone} onClick={() => setShowSheet("change-phone")} />
          <SettingRowNav label={t.exportData} onClick={() => setShowSheet("export")} />
          <SettingRowNav label={t.deleteAccount} destructive onClick={() => setConfirmDelete(true)} />
        </SettingsSection>

        {/* Help */}
        <SettingsSection title={t.help}>
          <SettingRowNav label={lang === "th" ? "คำถามที่พบบ่อย" : "FAQ"} onClick={() => setShowSheet("faq")} />
          <SettingRowNav label={lang === "th" ? "ติดต่อเรา" : "Contact Support"} onClick={() => setShowSheet("support")} />
        </SettingsSection>

        <button onClick={() => onNavigate("auth")} className="w-full py-3.5 bg-muted text-destructive rounded-xl text-sm font-semibold hover:bg-destructive/10 transition-colors focus-visible:ring-2 focus-visible:ring-ring mb-4">
          {t.logout}
        </button>
        <p className="text-center text-xs text-muted-foreground pb-4">
          TagMo v1.0.0 &bull; {lang === "th" ? "คนขับขี่ทุกคนสมควรได้รับความเป็นส่วนตัว" : "Every driver deserves privacy"}
        </p>
      </div>

      {/* Bottom Sheet / Modal */}
      {(showSheet || confirmDelete) && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={() => { setShowSheet(null); setConfirmDelete(false) }}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative w-full max-w-lg bg-card rounded-t-3xl p-6 pb-[env(safe-area-inset-bottom,24px)] animate-in slide-in-from-bottom-4" style={{ overscrollBehavior: "contain" }} onClick={(e) => e.stopPropagation()}>
            <div className="w-10 h-1 rounded-full bg-border mx-auto mb-4" aria-hidden="true" />

            {confirmDelete ? (
              <>
                <h3 className="font-bold text-foreground text-lg mb-2">{t.deleteAccount}</h3>
                <p className="text-sm text-muted-foreground mb-6">{t.deleteConfirm}</p>
                <div className="flex gap-3">
                  <button onClick={() => setConfirmDelete(false)} className="flex-1 py-3 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring">{t.cancel}</button>
                  <button onClick={() => { setConfirmDelete(false); onNavigate("auth") }} className="flex-1 py-3 bg-destructive text-destructive-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:ring-2 focus-visible:ring-ring">{t.confirmDeleteBtn}</button>
                </div>
              </>
            ) : showSheet === "premium" ? (
              <>
                <h3 className="font-bold text-foreground text-lg mb-2">{t.premium}</h3>
                <p className="text-sm text-muted-foreground mb-4">{t.premiumDesc}</p>
                <div className="space-y-2 mb-6">
                  {[
                    lang === "th" ? "วิดีโอคอลกับผู้สแกน" : "Video call with scanners",
                    lang === "th" ? "สถิติการสแกนโดยละเอียด" : "Detailed scan analytics",
                    lang === "th" ? "จัดการรถได้สูงสุด 5 คัน" : "Manage up to 5 vehicles",
                    lang === "th" ? "ไม่มีโฆษณา" : "No ads",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary flex-shrink-0" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowSheet(null)} className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">{lang === "th" ? "สมัคร ฿99/เดือน" : "Subscribe ฿99/month"}</button>
              </>
            ) : showSheet === "export" ? (
              <>
                <h3 className="font-bold text-foreground text-lg mb-2">{t.exportData}</h3>
                <p className="text-sm text-muted-foreground mb-4">{t.exportStarted}</p>
                <button onClick={() => setShowSheet(null)} className="w-full py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">{lang === "th" ? "ส่งออกข้อมูล" : "Export Data"}</button>
              </>
            ) : (
              <>
                <h3 className="font-bold text-foreground text-lg mb-2">
                  {showSheet === "auto-reply" ? t.autoReply : showSheet === "block-list" ? t.blockList : showSheet === "change-phone" ? t.changePhone : showSheet === "faq" ? (lang === "th" ? "คำถามที่พบบ่อย" : "FAQ") : (lang === "th" ? "ติดต่อเรา" : "Contact Support")}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">{t.comingSoon}</p>
                <button onClick={() => setShowSheet(null)} className="w-full py-3 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring">{t.close}</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

function SettingsSection({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">{title}</p>
      <div className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border">{children}</div>
    </div>
  )
}

function SettingRowToggle({ label, value, onChange, badge, icon }: { label: string; value: boolean; onChange: (v: boolean) => void; badge?: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      {icon && <div className="flex-shrink-0">{icon}</div>}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground font-medium">{label}</p>
        {badge && <div className="mt-0.5">{badge}</div>}
      </div>
      <button onClick={() => onChange(!value)} className={`w-11 h-6 rounded-full transition-colors flex items-center px-0.5 focus-visible:ring-2 focus-visible:ring-ring ${value ? "bg-primary" : "bg-neutral-300 dark:bg-neutral-600"}`} role="switch" aria-checked={value} aria-label={label}>
        <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${value ? "translate-x-5" : "translate-x-0"}`}></div>
      </button>
    </div>
  )
}

function SettingRowNav({ label, value, destructive, onClick }: { label: string; value?: string; destructive?: boolean; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-muted/50 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset">
      <p className={`flex-1 text-sm font-medium ${destructive ? "text-destructive" : "text-foreground"}`}>{label}</p>
      {value && <span className="text-sm text-muted-foreground">{value}</span>}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground flex-shrink-0" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
    </button>
  )
}
