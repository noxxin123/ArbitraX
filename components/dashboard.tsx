"use client"

import { useState } from "react"
import { SignalChart } from "@/components/signal-chart"

type TabId = "overview" | "opportunities" | "venues" | "pricing" | "wallet" | "audit"

const navItems: { id: TabId; label: string; index: string }[] = [
  { id: "overview", label: "Overview", index: "01" },
  { id: "opportunities", label: "Opportunities", index: "02" },
  { id: "venues", label: "Venues", index: "03" },
  { id: "pricing", label: "Pricing", index: "04" },
  { id: "wallet", label: "Connect wallet", index: "05" },
  { id: "audit", label: "Audit log", index: "06" },
]

const altStack = ["BTC", "ETH", "SOL", "SUI", "XRP", "AVAX", "HYPE"]

const microStats = [
  { label: "Net edge floor", value: "0.10%", note: "Paper threshold before execution." },
  { label: "Tracked venues", value: "3", note: "Coinbase, Kraken, Bybit." },
  { label: "Armed routes", value: "2", note: "Currently above model threshold." },
  { label: "Mode", value: "Paper", note: "No capital connected yet." },
]

const kpis = [
  { label: "Top route", value: "SOL → BYB", cls: "good", note: "Best live mock route in the current paper model, currently SOL across an alt stack." },
  { label: "Best net edge", value: "0.29%", note: "After fees and route floor assumptions on BTC, ETH, SOL, SUI, XRP, AVAX and HYPE." },
  { label: "Latency median", value: "33ms", note: "Healthy enough for paper-mode benchmarking." },
  { label: "Execution state", value: "Watch", note: "Human operator review still required." },
]

const topRoutes = [
  { pair: "SOL-USDT", route: "Coinbase → Bybit", net: "+0.29%", netCls: "good", status: "Armed", statusCls: "good" },
  { pair: "ETH-USD", route: "Coinbase → Kraken", net: "+0.13%", netCls: "warn", status: "Watch", statusCls: "warn" },
  { pair: "BTC-USD", route: "Coinbase → Kraken", net: "+0.09%", netCls: "bad", status: "Below floor", statusCls: "bad" },
]

const ladder = [
  { pair: "SOL-USDT", route: "Coinbase → Bybit", gross: "+0.52%", grossCls: "good", net: "+0.29%", netCls: "good", window: "1.8s" },
  { pair: "ETH-USD", route: "Coinbase → Kraken", gross: "+0.22%", grossCls: "good", net: "+0.13%", netCls: "warn", window: "2.4s" },
  { pair: "SUI-USDT", route: "Kraken → Bybit", gross: "+0.37%", grossCls: "good", net: "+0.18%", netCls: "warn", window: "2.1s" },
  { pair: "XRP-USD", route: "Coinbase → Kraken", gross: "+0.24%", grossCls: "good", net: "+0.12%", netCls: "warn", window: "2.6s" },
  { pair: "AVAX-USDT", route: "Coinbase → Bybit", gross: "+0.41%", grossCls: "good", net: "+0.19%", netCls: "warn", window: "1.4s" },
  { pair: "HYPE-USDT", route: "Kraken → Bybit", gross: "+0.63%", grossCls: "good", net: "+0.21%", netCls: "warn", window: "1.2s" },
]

const venues = [
  { tag: "USD anchor", name: "Coinbase", desc: "Institutional feel, strong USD rails, reliable public market data.", chips: ["24ms", "Healthy"] },
  { tag: "Spread leg", name: "Kraken", desc: "Deep liquidity on majors and useful second-leg comparison for pricing discipline.", chips: ["41ms", "Stable"] },
  { tag: "Expansion venue", name: "Bybit", desc: "Fast venue with more bursty behaviour, good for velocity and spread variety.", chips: ["33ms", "Fast"] },
]

const plans = [
  {
    tag: "Paper mode",
    tagCls: "",
    name: "Observer",
    desc: "For early validation, monitoring and narrative building around live opportunities without touching capital.",
    features: ["Live market pulse", "Spread board", "Paper simulation (later)"],
  },
  {
    tag: "Prop capital",
    tagCls: "warn",
    name: "Operator",
    desc: "For active desk workflows on pre-funded capital, with stricter governance and risk rails.",
    features: ["Everything in Observer", "Operator filters & alerts", "Capital limits & kill switch"],
    featured: true,
  },
  {
    tag: "Institutional",
    tagCls: "",
    name: "Desk",
    desc: "For firms that want Syncron wrapped as a dedicated product around their existing trading operation.",
    features: ["Dedicated infra", "Custom venue mix", "Onboarding & advisory"],
  },
]

const auditLog = [
  { time: "12:22:40", event: "Spread kill switch reviewed", scope: "Risk rails", result: "Confirmed", resultCls: "good" },
  { time: "12:18:12", event: "Bybit route moved to watch mode", scope: "Venue policy", result: "Logged", resultCls: "warn" },
  { time: "12:11:04", event: "Net edge floor updated to 0.10%", scope: "Execution rules", result: "Applied", resultCls: "good" },
  { time: "12:03:51", event: "Coinbase feed resynced after lag", scope: "Feed health", result: "Recovered", resultCls: "good" },
]

export function Dashboard() {
  const [tab, setTab] = useState<TabId>("overview")

  const handleTab = (id: TabId) => {
    setTab(id)
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="syncron">
      <div className="app">
        <div className="shell">
          <aside className="sidebar">
            <div className="brand">
              <div className="mark">
                <div className="mark-badge">S</div>
                <div>
                  <h1>Syncron</h1>
                  <p className="brand-sub">Operator console</p>
                </div>
              </div>
              <div className="status">Paper live</div>
            </div>
            <nav className="nav">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  className={tab === item.id ? "active" : undefined}
                  onClick={() => handleTab(item.id)}
                >
                  <span>{item.label}</span>
                  <small>{item.index}</small>
                </button>
              ))}
            </nav>
            <div className="side-card">
              <h3>Why it feels like SaaS</h3>
              <p>
                The console is split into product-like tabs, with separate surfaces for opportunities, venues, pricing
                and capital flows. Less &quot;everything at once&quot;, more SaaS desk.
              </p>
            </div>
            <div className="side-card">
              <h3>Current mode</h3>
              <p>
                Public data, paper execution, alt stack coverage (BTC, ETH, SOL, SUI, XRP, AVAX, HYPE) and operator
                review — all before any capital ever connects.
              </p>
            </div>
          </aside>

          <main className="main">
            <section className="hero">
              <div className="hero-top">
                <div>
                  <div className="eyebrow">Cross-venue execution intelligence</div>
                  <h2>Built to look like a SaaS desk, not a brochure.</h2>
                  <p>
                    Syncron is positioned as a SaaS desk for cross-venue execution: filtered opportunities, venue
                    health, capital workflows and pricing, all separated into clearer product sections for operators and
                    decision-makers.
                  </p>
                  <div className="hero-actions">
                    <button className="btn primary" onClick={() => handleTab("opportunities")}>
                      Start paper mode
                    </button>
                    <button className="btn" onClick={() => handleTab("pricing")}>
                      Review plans
                    </button>
                    <button className="btn">Request desk access</button>
                  </div>
                </div>
                <div className="list-card signal-card">
                  <small className="signal-label">Today&apos;s signal</small>
                  <div className="signal-value">+0.29%</div>
                  <p>Best live mock route: buy SOL on Coinbase, sell on Bybit, after fees and paper risk floor.</p>
                  <div className="chip">3 venues synced</div>
                  <div className="chip">7 pairs tracked</div>
                  <div className="chip">BTC · ETH · SOL · SUI · XRP · AVAX · HYPE</div>
                </div>
              </div>
              <div className="hero-grid">
                <div className="viz">
                  <div className="viz-head">
                    <div>
                      <small>Spread arc</small>
                      <h3>Opportunity pulse</h3>
                    </div>
                    <div className="chip">Realtime visual</div>
                  </div>
                  <div className="spark-wrap">
                    <SignalChart />
                  </div>
                </div>
                <div className="mini-panel">
                  <div className="micro-grid">
                    {microStats.map((m) => (
                      <div className="micro" key={m.label}>
                        <span>{m.label}</span>
                        <strong>{m.value}</strong>
                        <em>{m.note}</em>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="tabs-panel">
              <div className="tabs">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    className={`tab${tab === item.id ? " active" : ""}`}
                    onClick={() => handleTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            {tab === "overview" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Overview</small>
                    <h3>Cleaner executive snapshot</h3>
                  </div>
                  <div className="chip">Less clutter, more signal</div>
                </div>
                <div className="kpi-row">
                  {kpis.map((k) => (
                    <div className="kpi" key={k.label}>
                      <span>{k.label}</span>
                      <strong className={k.cls}>{k.value}</strong>
                      <p>{k.note}</p>
                    </div>
                  ))}
                </div>
                <div className="op-grid">
                  <div className="list-card">
                    <div className="section-head">
                      <div>
                        <small>Top routes</small>
                        <h3>What matters right now</h3>
                      </div>
                    </div>
                    <table>
                      <thead>
                        <tr>
                          <th>Pair</th>
                          <th>Route</th>
                          <th>Net</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topRoutes.map((r) => (
                          <tr key={r.pair}>
                            <td className="strong-text">{r.pair}</td>
                            <td>{r.route}</td>
                            <td className={r.netCls}>{r.net}</td>
                            <td className={r.statusCls}>{r.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="list-card">
                    <div className="section-head">
                      <div>
                        <small>Visual stack</small>
                        <h3>Desk posture</h3>
                      </div>
                    </div>
                    <div className="chip">Paper execution</div>
                    <div className="chip">Venue health</div>
                    <div className="chip">Capital later</div>
                    <div className="empty-note">
                      This panel deliberately stays lighter. The previous version felt too packed because every
                      component fought for attention in the same viewport.
                    </div>
                  </div>
                </div>
              </section>
            )}

            {tab === "opportunities" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Opportunities</small>
                    <h3>Live spread ladder</h3>
                  </div>
                  <div>
                    {altStack.map((c) => (
                      <span className="chip" key={c}>
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="op-grid">
                  <div className="list-card">
                    <table>
                      <thead>
                        <tr>
                          <th>Pair</th>
                          <th>Route</th>
                          <th>Gross</th>
                          <th>Net</th>
                          <th>Window</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ladder.map((r) => (
                          <tr key={r.pair}>
                            <td className="strong-text">{r.pair}</td>
                            <td>{r.route}</td>
                            <td className={r.grossCls}>{r.gross}</td>
                            <td className={r.netCls}>{r.net}</td>
                            <td>{r.window}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="list-card">
                    <div className="section-head">
                      <div>
                        <small>Filter logic</small>
                        <h3>Operator controls</h3>
                      </div>
                    </div>
                    <div className="chip">Min edge: 0.10%</div>
                    <div className="chip">Paper mode only</div>
                    <div className="chip">Thin books flagged</div>
                    <p style={{ marginTop: 14, color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>
                      The screen is intentionally more visual and less dashboard-noisy. One ladder, one side panel, one
                      control story instead of multiple cramped widgets.
                    </p>
                  </div>
                </div>
              </section>
            )}

            {tab === "venues" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Venues</small>
                    <h3>Cleaner exchange comparison</h3>
                  </div>
                  <div className="chip">3-venue stack</div>
                </div>
                <div className="venue-grid">
                  {venues.map((v) => (
                    <div className="list-card" key={v.name}>
                      <small className="label-small">{v.tag}</small>
                      <h3>{v.name}</h3>
                      <p>{v.desc}</p>
                      {v.chips.map((c) => (
                        <div className="chip" key={c}>
                          {c}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {tab === "pricing" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Pricing</small>
                    <h3>Product tiers that feel like SaaS</h3>
                  </div>
                  <div className="chip">Business layer</div>
                </div>
                <div className="pricing">
                  {plans.map((p) => (
                    <div className={`price-card${p.featured ? " featured" : ""}`} key={p.name}>
                      <small className={`label-small ${p.tagCls}`}>{p.tag}</small>
                      <h4>{p.name}</h4>
                      <p>{p.desc}</p>
                      <ul>
                        {p.features.map((f) => (
                          <li key={f}>{f}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {tab === "wallet" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Connect wallet</small>
                    <h3>Future capital workflow</h3>
                  </div>
                  <div className="chip">Not required in paper mode</div>
                </div>
                <div className="wallet-grid">
                  <div className="list-card">
                    <h3>Why connect later</h3>
                    <p>
                      Show balances, preview capital allocation, and put operator approval between strategy and funds.
                      The UX is framed as optional until the product is ready for real capital.
                    </p>
                    <div className="chip">MetaMask</div>
                    <div className="chip">WalletConnect</div>
                    <div className="chip">Rabby</div>
                  </div>
                  <div className="list-card">
                    <h3>Today</h3>
                    <p>
                      No wallet is needed to explore the platform. This keeps the entry point lighter and more
                      trustworthy while the core desk experience is still being shaped.
                    </p>
                    <div className="hero-actions" style={{ marginTop: 18 }}>
                      <button className="btn">Connect wallet</button>
                      <button className="btn primary">Stay in paper mode</button>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {tab === "audit" && (
              <section className="content-panel">
                <div className="section-head">
                  <div>
                    <small>Audit log</small>
                    <h3>Governance trail</h3>
                  </div>
                  <div className="chip">Operator history</div>
                </div>
                <div className="audit-grid">
                  <div className="list-card">
                    <table>
                      <thead>
                        <tr>
                          <th>Time</th>
                          <th>Event</th>
                          <th>Scope</th>
                          <th>Result</th>
                        </tr>
                      </thead>
                      <tbody>
                        {auditLog.map((a) => (
                          <tr key={a.time}>
                            <td>{a.time}</td>
                            <td className="strong-text">{a.event}</td>
                            <td>{a.scope}</td>
                            <td className={a.resultCls}>{a.result}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
