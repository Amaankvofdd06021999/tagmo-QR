"use client"

import { useState } from "react"

interface TagsScreenProps {
  lang: "th" | "en"
}

const tags = [
  { id: "1", tagId: "TM-Ab3xK9mP2qZ4", vehicle: "Honda City", plate: "กทม 8812", type: "Car Window Cling", typeTh: "แผ่นติดกระจก", status: "active", scans: 12, purchased: "1 ม.ค. 2026", lastScan: "วันนี้ 14:32" },
  { id: "2", tagId: "TM-Cx7mR4kP9wY2", vehicle: "Honda Click 125", plate: "กทม 2219", type: "Motorbike Sticker", typeTh: "สติ๊กเกอร์มอเตอร์ไซค์", status: "active", scans: 3, purchased: "15 ม.ค. 2026", lastScan: "เมื่อวาน" },
]

const tagProducts = [
  { id: "a", name: "Car Window Cling", nameTh: "แผ่นติดกระจกรถยนต์", price: "฿149", priceNum: 149, size: "7\u00d77\u00a0cm", description: "Static cling inside windshield", descTh: "ติดด้านในกระจกหน้า", popular: true },
  { id: "b", name: "Motorbike Sticker", nameTh: "สติ๊กเกอร์มอเตอร์ไซค์", price: "฿99", priceNum: 99, size: "5\u00d75\u00a0cm", description: "Weatherproof vinyl sticker", descTh: "ไวนิลกันน้ำ", popular: false },
  { id: "c", name: "NFC + QR Combo", nameTh: "NFC + QR คอมโบ", price: "฿249", priceNum: 249, size: "7\u00d77\u00a0cm", description: "Tap OR scan \u2014 premium PVC", descTh: "แตะหรือสแกน \u2014 PVC พรีเมียม", popular: false },
  { id: "d", name: "Premium Metal", nameTh: "โลหะพรีเมียม", price: "฿499", priceNum: 499, size: "7\u00d77\u00a0cm", description: "Anodized aluminum engraved QR", descTh: "อะลูมิเนียมจารึก QR", popular: false },
]

export function TagsScreen({ lang }: TagsScreenProps) {
  const [activeTab, setActiveTab] = useState<"my" | "order">("my")
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null)
  const [viewingQR, setViewingQR] = useState<string | null>(null)
  const [sharedTag, setSharedTag] = useState<string | null>(null)
  const [freeGenerated, setFreeGenerated] = useState(false)
  const [checkoutDone, setCheckoutDone] = useState(false)

  const t = {
    title: lang === "th" ? "แท็ก QR ของฉัน" : "My QR Tags",
    myTags: lang === "th" ? "แท็กของฉัน" : "My Tags",
    orderNew: lang === "th" ? "สั่งซื้อแท็กใหม่" : "Order New Tag",
    active: lang === "th" ? "ใช้งาน" : "Active",
    scans: lang === "th" ? "การสแกน" : "Scans",
    lastScan: lang === "th" ? "สแกนล่าสุด" : "Last Scan",
    viewQR: lang === "th" ? "ดู QR" : "View QR",
    share: lang === "th" ? "แชร์" : "Share",
    shared: lang === "th" ? "คัดลอกแล้ว" : "Copied",
    popular: lang === "th" ? "ยอดนิยม" : "Popular",
    addToCart: lang === "th" ? "เพิ่มลงตะกร้า" : "Add to Cart",
    freeDigital: lang === "th" ? "ฟรี! QR ดิจิทัล" : "Free! Digital QR",
    freeDesc: lang === "th" ? "ดาวน์โหลด QR ได้ฟรีทันที \u2014 ไม่ต้องรอจัดส่ง" : "Download your QR instantly \u2014 no shipping wait",
    generateFree: lang === "th" ? "สร้าง QR ฟรี" : "Generate Free QR",
    generated: lang === "th" ? "สร้างแล้ว! ดูในแท็กของฉัน" : "Generated! See My Tags",
    back: lang === "th" ? "กลับ" : "Back",
    checkoutBtn: lang === "th" ? "ชำระเงิน \u2014 PromptPay / บัตรเครดิต" : "Checkout \u2014 PromptPay / Credit Card",
    orderPlaced: lang === "th" ? "สั่งซื้อสำเร็จ! จัดส่งภายใน 3\u20135 วัน" : "Order placed! Delivery in 3\u20135 days",
  }

  const viewingTag = tags.find(tg => tg.id === viewingQR)

  // QR view for a tag
  if (viewingQR && viewingTag) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
          <button onClick={() => setViewingQR(null)} className="p-2 -ml-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg focus-visible:ring-2 focus-visible:ring-ring" aria-label={t.back}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <h2 className="font-bold text-foreground text-base">QR Code &mdash; {viewingTag.vehicle}</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-48 h-48 bg-white rounded-2xl p-3 shadow-lg border border-border mb-4">
            <div className="w-full h-full bg-neutral-900 rounded-xl flex items-center justify-center">
              <TagMiniQR size={160} />
            </div>
          </div>
          <h3 className="font-bold text-foreground text-lg mb-1">{viewingTag.vehicle}</h3>
          <p className="text-muted-foreground text-sm">{viewingTag.plate}</p>
          <p className="text-xs text-muted-foreground font-mono mt-1">{viewingTag.tagId}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      <div className="px-4 pt-4 pb-3 border-b border-border bg-card sticky top-0">
        <h1 className="text-xl font-bold text-foreground mb-3">{t.title}</h1>
        <div className="flex gap-2">
          {(["my", "order"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setCheckoutDone(false) }}
              className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                activeTab === tab ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
              }`}
            >
              {tab === "my" ? t.myTags : t.orderNew}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "my" && (
        <div className="px-4 py-4 space-y-3">
          {tags.map((tag) => (
            <div key={tag.id} className="bg-card border border-border rounded-2xl p-4">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-foreground text-sm">{tag.vehicle}</p>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-success status-pulse" aria-hidden="true"></div>
                      <span className="text-xs text-success font-medium">{t.active}</span>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{tag.plate}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 font-mono">{tag.tagId}</p>
                </div>
                <button onClick={() => setViewingQR(tag.id)} className="w-14 h-14 bg-neutral-900 rounded-xl flex items-center justify-center p-1.5 flex-shrink-0 hover:opacity-80 transition-opacity focus-visible:ring-2 focus-visible:ring-ring" aria-label={`${t.viewQR} ${tag.vehicle}`}>
                  <TagMiniQR size={44} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="bg-muted rounded-xl p-2.5 text-center">
                  <p className="font-bold text-foreground text-base" style={{ fontVariantNumeric: "tabular-nums" }}>{tag.scans}</p>
                  <p className="text-[10px] text-muted-foreground">{t.scans}</p>
                </div>
                <div className="bg-muted rounded-xl p-2.5 text-center col-span-2">
                  <p className="font-medium text-foreground text-xs truncate">{tag.lastScan}</p>
                  <p className="text-[10px] text-muted-foreground">{t.lastScan}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button onClick={() => setViewingQR(tag.id)} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-primary text-primary-foreground rounded-xl text-xs font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><rect x="8" y="8" width="8" height="8"/></svg>
                  {t.viewQR}
                </button>
                {sharedTag === tag.id ? (
                  <div className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-success-bg text-success rounded-xl text-xs font-semibold" role="status">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                    {t.shared}
                  </div>
                ) : (
                  <button onClick={() => { setSharedTag(tag.id); setTimeout(() => setSharedTag(null), 2000) }} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-muted text-foreground rounded-xl text-xs font-semibold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                    {t.share}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "order" && (
        <div className="px-4 py-4 space-y-3">
          {checkoutDone ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-success flex items-center justify-center mb-4" aria-hidden="true">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 className="font-bold text-foreground text-lg mb-1">{lang === "th" ? "สั่งซื้อสำเร็จ!" : "Order Placed!"}</h3>
              <p className="text-sm text-muted-foreground">{t.orderPlaced}</p>
              <button onClick={() => { setActiveTab("my"); setCheckoutDone(false); setSelectedProduct(null) }} className="mt-6 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                {t.myTags}
              </button>
            </div>
          ) : (
            <>
              {/* Free Digital QR */}
              <div className="p-4 bg-primary-subtle border border-primary/30 rounded-2xl">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-bold text-primary text-sm">{t.freeDigital}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.freeDesc}</p>
                  </div>
                  <span className="text-lg font-bold text-primary flex-shrink-0">฿0</span>
                </div>
                {freeGenerated ? (
                  <div className="w-full py-2.5 bg-success-bg text-success rounded-xl text-sm font-semibold text-center" role="status">
                    {t.generated}
                  </div>
                ) : (
                  <button onClick={() => setFreeGenerated(true)} className="w-full py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring">
                    {t.generateFree}
                  </button>
                )}
              </div>

              {tagProducts.map((product) => (
                <div key={product.id} className={`p-4 bg-card border rounded-2xl transition-colors ${selectedProduct === product.id ? "border-primary" : "border-border"}`}>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="font-bold text-foreground text-sm">{lang === "th" ? product.nameTh : product.name}</p>
                        {product.popular && (
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-primary text-primary-foreground rounded-full">{t.popular}</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{lang === "th" ? product.descTh : product.description}</p>
                      <p className="text-xs text-muted-foreground">{product.size}</p>
                    </div>
                    <span className="text-lg font-bold text-foreground flex-shrink-0">{product.price}</span>
                  </div>
                  <button
                    onClick={() => setSelectedProduct(selectedProduct === product.id ? null : product.id)}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                      selectedProduct === product.id ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-accent"
                    }`}
                  >
                    {selectedProduct === product.id ? (lang === "th" ? "เพิ่มแล้ว \u2713" : "Added \u2713") : t.addToCart}
                  </button>
                </div>
              ))}

              {selectedProduct && (
                <button onClick={() => setCheckoutDone(true)} className="w-full py-4 bg-primary text-primary-foreground rounded-2xl text-base font-bold mt-2 hover:bg-primary-dark transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  {t.checkoutBtn}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

function TagMiniQR({ size }: { size: number }) {
  const cells = 11
  const cellSize = size / cells
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1],[1,0,0,0,0,0,1,0,0,1,1],[1,0,1,1,1,0,1,0,1,0,0],[1,0,1,1,1,0,1,0,0,0,1],[1,0,1,1,1,0,1,0,1,1,0],
    [1,0,0,0,0,0,1,0,0,1,0],[1,1,1,1,1,1,1,0,1,0,1],[0,0,0,0,0,0,0,0,0,1,0],[1,0,1,1,0,1,1,1,0,0,1],[0,1,0,1,0,0,0,1,1,0,0],[1,1,1,0,1,1,0,1,0,1,1],
  ]
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      {pattern.flatMap((row, r) => row.map((cell, c) => cell ? <rect key={`${r}-${c}`} x={c * cellSize} y={r * cellSize} width={cellSize} height={cellSize} fill="white" /> : null))}
    </svg>
  )
}
