"use client"

import { useState } from "react"
import { AuthPage } from "@/components/auth/auth-page"
import { ScannerPage } from "@/components/scanner/scanner-page"
import { DashboardScreen } from "@/components/app/dashboard"
import { VehiclesScreen } from "@/components/app/vehicles"
import { NotificationsScreen } from "@/components/app/notifications"
import { TagsScreen } from "@/components/app/tags"
import { SettingsScreen } from "@/components/app/settings"
import { OnboardingFlow } from "@/components/app/onboarding"

type AppView = "auth" | "scanner" | "app" | "onboarding"
type AppTab = "home" | "vehicles" | "notifications" | "tags" | "settings"

export default function Home() {
  const [view, setView] = useState<AppView>("auth")
  const [activeTab, setActiveTab] = useState<AppTab>("home")
  const [isDark, setIsDark] = useState(false)
  const [lang, setLang] = useState<"th" | "en">("th")

  const handleAuthFlow = (flow: "qr-scan" | "new-user" | "existing-user") => {
    switch (flow) {
      case "qr-scan":
        setView("scanner")
        break
      case "new-user":
        setView("onboarding")
        break
      case "existing-user":
        setView("app")
        setActiveTab("home")
        break
    }
  }

  const handleGetQR = () => setView("onboarding")
  const handleOnboardingComplete = () => { setView("app"); setActiveTab("home") }
  const handleLogout = () => { setView("auth") }

  const appContent = () => {
    switch (activeTab) {
      case "home":          return <DashboardScreen lang={lang} onNavigate={setActiveTab} />
      case "vehicles":      return <VehiclesScreen lang={lang} />
      case "notifications": return <NotificationsScreen lang={lang} />
      case "tags":          return <TagsScreen lang={lang} />
      case "settings":      return <SettingsScreen lang={lang} isDark={isDark} onToggleDark={() => setIsDark(!isDark)} onNavigate={(m) => { if (m === "auth") handleLogout(); }} onToggleLang={() => setLang(lang === "th" ? "en" : "th")} />
      default:              return <DashboardScreen lang={lang} onNavigate={setActiveTab} />
    }
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-[100dvh] bg-background text-foreground flex flex-col">

        {/* Top utility bar - only visible when not on auth page */}
        {view !== "auth" && (
          <header className="flex-shrink-0 bg-card/80 backdrop-blur-lg border-b border-border sticky top-0 z-50">
            <div className="flex items-center justify-between px-4 py-2.5 max-w-lg mx-auto">
              {/* Left: back to auth / logo */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring rounded-lg px-1.5 py-1 transition-colors"
                  aria-label={lang === "th" ? "ออกจากระบบ" : "Sign out"}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6"/>
                  </svg>
                </button>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center" aria-hidden="true">
                    <span className="text-white font-bold text-[9px] tracking-tight">TM</span>
                  </div>
                  <span className="font-bold text-foreground text-sm">TagMo</span>
                </div>
              </div>

              {/* Right controls */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setLang(lang === "th" ? "en" : "th")}
                  className="px-2.5 py-1 rounded-full text-xs font-semibold bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={lang === "th" ? "Switch to English" : "เปลี่ยนเป็นภาษาไทย"}
                >
                  {lang === "th" ? "EN" : "TH"}
                </button>
                <button
                  onClick={() => setIsDark(!isDark)}
                  className="p-1.5 rounded-lg bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                >
                  {isDark ? (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                    </svg>
                  ) : (
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Main content */}
        <main className="flex-1 flex flex-col max-w-lg mx-auto w-full">
          {view === "auth" && (
            <AuthPage
              lang={lang}
              onSelectFlow={handleAuthFlow}
              onBypass={handleAuthFlow}
            />
          )}

          {view === "scanner" && (
            <ScannerPage lang={lang} onGetQR={handleGetQR} onBack={handleLogout} />
          )}

          {view === "onboarding" && (
            <OnboardingFlow lang={lang} onComplete={handleOnboardingComplete} />
          )}

          {view === "app" && (
            <div className="flex flex-col flex-1">
              <div className="flex-1 overflow-y-auto">
                {appContent()}
              </div>
              <BottomTabBar activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />
            </div>
          )}
        </main>

      </div>
    </div>
  )
}

function BottomTabBar({
  activeTab,
  onTabChange,
  lang,
}: {
  activeTab: AppTab
  onTabChange: (tab: AppTab) => void
  lang: "th" | "en"
}) {
  const tabs: { key: AppTab; labelTh: string; labelEn: string; icon: (a: boolean) => React.ReactNode }[] = [
    {
      key: "home",
      labelTh: "หน้าหลัก",
      labelEn: "Home",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9,22 9,12 15,12 15,22"/>
        </svg>
      ),
    },
    {
      key: "vehicles",
      labelTh: "รถ",
      labelEn: "Vehicles",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 17H5v-5l2-6h10l2 6v5z"/>
          <circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>
          <path d="M5 12H3M21 12h-2"/>
        </svg>
      ),
    },
    {
      key: "notifications",
      labelTh: "แจ้งเตือน",
      labelEn: "Alerts",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
      ),
    },
    {
      key: "tags",
      labelTh: "แท็ก",
      labelEn: "Tags",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l7.29-7.29a1 1 0 0 0 0-1.42L12 2z"/>
          <path d="M7 7h.01"/>
        </svg>
      ),
    },
    {
      key: "settings",
      labelTh: "ตั้งค่า",
      labelEn: "Settings",
      icon: (a) => (
        <svg width="22" height="22" viewBox="0 0 24 24" fill={a ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      ),
    },
  ]

  return (
    <nav className="flex-shrink-0 bg-card/80 backdrop-blur-xl border-t border-border sticky bottom-0 pb-[env(safe-area-inset-bottom,0px)]" aria-label={lang === "th" ? "เมนูหลัก" : "Main navigation"}>
      <div className="flex items-center justify-around py-2 px-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl transition-colors min-w-[44px] min-h-[44px] justify-center focus-visible:ring-2 focus-visible:ring-ring ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={lang === "th" ? tab.labelTh : tab.labelEn}
              aria-current={active ? "page" : undefined}
            >
              {tab.icon(active)}
              <span className={`text-[10px] font-medium leading-none ${active ? "text-primary" : "text-muted-foreground"}`}>
                {lang === "th" ? tab.labelTh : tab.labelEn}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
