"use client"

export function MobileAppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto" style={{ width: "390px" }}>
      {/* Phone frame */}
      <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-neutral-200 dark:border-neutral-700 bg-card"
        style={{ height: "780px" }}
      >
        {/* Status bar */}
        <div className="flex items-center justify-between px-6 py-2 bg-card text-foreground text-xs font-medium">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
              <rect x="0" y="3" width="3" height="9" rx="1" opacity="0.3"/>
              <rect x="4.5" y="2" width="3" height="10" rx="1" opacity="0.5"/>
              <rect x="9" y="1" width="3" height="11" rx="1" opacity="0.7"/>
              <rect x="13.5" y="0" width="2.5" height="12" rx="1"/>
            </svg>
            <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
              <path d="M7.5 2.5C9.8 2.5 11.8 3.5 13.2 5.1L14.5 3.8C12.7 1.9 10.2 0.7 7.5 0.7C4.8 0.7 2.3 1.9 0.5 3.8L1.8 5.1C3.2 3.5 5.2 2.5 7.5 2.5Z" opacity="0.3"/>
              <path d="M7.5 5.5C9 5.5 10.3 6.1 11.3 7.1L12.6 5.8C11.2 4.5 9.4 3.7 7.5 3.7C5.6 3.7 3.8 4.5 2.4 5.8L3.7 7.1C4.7 6.1 6 5.5 7.5 5.5Z" opacity="0.6"/>
              <circle cx="7.5" cy="10.5" r="1.5"/>
            </svg>
            <div className="flex items-center gap-0.5">
              <div className="w-6 h-3 rounded-sm border border-current relative">
                <div className="absolute left-0.5 top-0.5 bottom-0.5 bg-current rounded-[1px]" style={{ width: "80%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Island */}
        <div className="flex justify-center -mt-1 mb-1">
          <div className="w-28 h-7 bg-black rounded-full"></div>
        </div>

        {/* Content */}
        <div className="flex flex-col overflow-hidden" style={{ height: "700px" }}>
          {children}
        </div>
      </div>
    </div>
  )
}
