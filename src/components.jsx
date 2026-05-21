import { useState } from "react";
import { clippers, tierColors } from "./data";

function TierPill({ tier }) {
  const t = tierColors[tier] || tierColors.Bronze;
  return (
    <span style={{
      background: t.bg, color: t.color, border: `0.5px solid ${t.border}`,
      padding: "3px 9px", borderRadius: 20, fontSize: 9, fontWeight: 600, letterSpacing: 0.3
    }}>{tier.toUpperCase()}</span>
  );
}

function Avatar({ av, bg, c, size = 38 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg, color: c,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 600, flexShrink: 0
    }}>{av}</div>
  );
}

export function Nav({ connected, setConnected, setPage }) {
  return (
    <nav style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 32px", borderBottom: "0.5px solid rgba(255,255,255,0.06)"
    }}>
      <div onClick={() => setPage("home")} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, fontWeight: 600, color: "#fff", cursor: "pointer" }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#7c5cfc,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 13, color: "#fff" }}>◈</span>
        </div>
        ClipRank
      </div>
      <div style={{ display: "flex", gap: 28 }}>
        {["Leaderboard", "How it works", "For creators"].map(l => (
          <button key={l} onClick={() => setPage("home")} style={{
            fontSize: 13, color: "#888", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit"
          }}>{l}</button>
        ))}
      </div>
      <div>
        {!connected ? (
          <button onClick={() => { setConnected(true); setPage("dashboard"); }} style={{
            display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 8,
            background: "#22c55e", color: "#000", fontSize: 12, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "inherit"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#000", display: "inline-block" }}></span>
            My Dashboard
          </button>
        ) : (
          <button onClick={() => setPage("dashboard")} style={{
            display: "flex", alignItems: "center", gap: 7, padding: "8px 18px", borderRadius: 8,
            background: "#1e1535", color: "#c4b5fd", fontSize: 12, fontWeight: 600,
            border: "0.5px solid #7c5cfc", cursor: "pointer", fontFamily: "inherit"
          }}>My Dashboard</button>
        )}
      </div>
    </nav>
  );
}

export function Home({ showProfile, selectedTier, setSelectedTier, selectedNiche, setSelectedNiche, setPage, setConnected }) {
  const [ddOpen, setDdOpen] = useState(false);
  const tiers = ["All", "GOAT", "Platinum", "Gold", "Silver", "Bronze"];
  const niches = ["All niches", "Gaming", "IRL", "Sports", "Podcast", "Music", "Comedy", "Finance"];
  const top3 = clippers.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]];

  const filtered = clippers.filter(c => {
    const tierMatch = selectedTier === "All" || c.tier === selectedTier;
    const nicheMatch = selectedNiche === "All niches" || c.niches.includes(selectedNiche);
    return tierMatch && nicheMatch;
  });

  return (
    <div>
      {/* Hero */}
      <div style={{ padding: "56px 32px 48px", textAlign: "center", position: "relative" }}>
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300,
          background: "radial-gradient(ellipse at center,rgba(124,92,252,0.14) 0%,transparent 70%)",
          pointerEvents: "none"
        }} />
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "rgba(255,255,255,0.04)", border: "0.5px solid rgba(255,255,255,0.1)",
          borderRadius: 20, padding: "5px 14px", fontSize: 11, color: "#777", marginBottom: 24
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }}></span>
          Live · 1,204 ranked clippers
        </div>
        <h1 style={{ fontSize: 52, fontWeight: 600, color: "#fff", lineHeight: 1.1, marginBottom: 14, letterSpacing: -1.5 }}>
          Ranked by results.<br />
          <span style={{ color: "#7c5cfc" }}>Hired by creators.</span>
        </h1>
        <p style={{ fontSize: 15, color: "#888", lineHeight: 1.7, maxWidth: 500, margin: "0 auto 32px" }}>
          ClipScore turns every video post on X into a measurable, public rank. Climb the ladder. Get hired by the creators who matter.
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button onClick={() => { setConnected(true); setPage("dashboard"); }} style={{
            padding: "12px 24px", borderRadius: 10, background: "#7c5cfc", color: "#fff",
            fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer", fontFamily: "inherit"
          }}>Get my ClipScore →</button>
          <button style={{
            padding: "12px 24px", borderRadius: 10, background: "rgba(255,255,255,0.05)", color: "#ccc",
            fontSize: 13, fontWeight: 500, border: "0.5px solid rgba(255,255,255,0.1)", cursor: "pointer", fontFamily: "inherit"
          }}>I'm hiring clippers</button>
        </div>
      </div>

      {/* Podium */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, padding: "0 32px 48px", alignItems: "end" }}>
        {podiumOrder.map((c) => {
  const isFirst = c.rank === 1;
  return (
    <div key={c.id} onClick={() => showProfile(c.id)} style={{
      background: isFirst ? "#16102e" : "#13131f",
      border: isFirst ? "0.5px solid rgba(124,92,252,0.6)" : "0.5px solid rgba(255,255,255,0.09)",
      borderRadius: 16, padding: "16px 20px", cursor: "pointer",
      position: "relative", overflow: "hidden",
      boxShadow: isFirst ? "0 0 60px rgba(124,92,252,0.25), 0 0 120px rgba(124,92,252,0.1)" : "none",
      transition: "border-color 0.2s"
    }}>
      {isFirst && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "radial-gradient(ellipse at 50% 0%, rgba(124,92,252,0.18) 0%, transparent 70%)",
          pointerEvents: "none"
        }} />
      )}
      {isFirst && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,#7c5cfc,transparent)" }} />
      )}

      {/* Top row: rank + tier */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
        <span style={{ fontSize: 11, color: "#888", fontWeight: 500 }}>#{c.rank}</span>
        <TierPill tier={c.tier} />
      </div>

      {/* Name + avatar */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <Avatar av={c.av} bg={c.bg} c={c.c} size={36} />
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{c.name}</div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{c.handle}</div>
        </div>
      </div>

      {/* Score + stats side by side */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 9, color: "#888", textTransform: "uppercase", letterSpacing: 1, marginBottom: 3 }}>CLIPSCORE</div>
          <div style={{ fontSize: 32, fontWeight: 600, color: "#fff", letterSpacing: -1, lineHeight: 1 }}>{c.score}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 3 }}>{c.avg} avg views</div>
          <div style={{ fontSize: 12, color: "#888" }}>{c.hit} hit rate</div>
        </div>
      </div>
    </div>
  );
})}
      </div>

      {/* Leaderboard */}
      <div style={{ padding: "0 32px 48px" }}>
        <div style={{ fontSize: 22, fontWeight: 600, color: "#fff", letterSpacing: -0.5, marginBottom: 4 }}>Leaderboard</div>
        <div style={{ fontSize: 12, color: "#888", marginBottom: 20 }}>Ranked by ClipScore · Updated continuously from X</div>

        {/* Filters */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          {/* Niche dropdown */}
          <div style={{ position: "relative" }}>
            <button onClick={() => setDdOpen(!ddOpen)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: 8,
              background: "#13131f", border: "0.5px solid rgba(255,255,255,0.12)",
              color: "#aaa", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit", minWidth: 150, justifyContent: "space-between"
            }}>
              <span>{selectedNiche}</span>
              <span style={{ fontSize: 10 }}>▾</span>
            </button>
            {ddOpen && (
              <div style={{
                position: "absolute", top: "calc(100% + 6px)", left: 0,
                background: "#13131f", border: "0.5px solid rgba(255,255,255,0.12)",
                borderRadius: 10, padding: 6, minWidth: 180, zIndex: 100
              }}>
                {niches.map(n => (
                  <button key={n} onClick={() => { setSelectedNiche(n); setDdOpen(false); }} style={{
                    display: "block", width: "100%", textAlign: "left", padding: "8px 12px", borderRadius: 7,
                    fontSize: 12,
                    color: selectedNiche === n ? "#a78bfa" : "#888",
                    background: selectedNiche === n ? "rgba(124,92,252,0.15)" : "transparent",
                    border: "none", cursor: "pointer", fontFamily: "inherit"
                  }}>{n}</button>
                ))}
              </div>
            )}
          </div>

          {/* Tier tabs */}
          <div style={{
            display: "flex", background: "#13131f",
            border: "0.5px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: 3, gap: 2
          }}>
            {tiers.map(t => (
              <button key={t} onClick={() => setSelectedTier(t)} style={{
                padding: "6px 14px", borderRadius: 7, fontSize: 12, fontWeight: 500, cursor: "pointer",
                border: "none", fontFamily: "inherit",
                background: selectedTier === t ? "rgba(255,255,255,0.12)" : "transparent",
                color: selectedTier === t ? "#fff" : "#555"
              }}>{t}</button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div style={{ border: "0.5px solid rgba(255,255,255,0.09)", borderRadius: 14, overflow: "hidden", background: "#13131f" }}>
          {/* Header */}
          <div style={{
            display: "grid", gridTemplateColumns: "64px 1fr 130px 100px 100px 110px",
            padding: "12px 20px", background: "#0f0f1e", borderBottom: "0.5px solid rgba(255,255,255,0.08)"
          }}>
            {["Rank", "Clipper", "Tier", "Avg views", "Hit rate", "ClipScore"].map((h, i) => (
              <div key={h} style={{
                fontSize: 10, fontWeight: 500, color: "#888",
                textTransform: "uppercase", letterSpacing: 0.8,
                textAlign: i === 5 ? "right" : "left"
              }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {filtered.map((c, idx) => {
            const rankColor = c.rank === 1 ? "#f5a623" : c.rank === 2 ? "#888" : c.rank === 3 ? "#cd7f32" : "#444";
            return (
              <div key={c.id} onClick={() => showProfile(c.id)}
                style={{
                  display: "grid", gridTemplateColumns: "64px 1fr 130px 100px 100px 110px",
                  padding: "14px 20px",
                  borderBottom: idx < filtered.length - 1 ? "0.5px solid rgba(255,255,255,0.06)" : "none",
                  alignItems: "center", cursor: "pointer", transition: "background 0.1s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#1a1a2e"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: rankColor }}>#{c.rank}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Avatar av={c.av} bg={c.bg} c={c.c} size={34} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: "#fff" }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: "#888" }}>{c.handle}</div>
                  </div>
                </div>
                <div><TierPill tier={c.tier} /></div>
                <div style={{ fontSize: 13, color: "#777" }}>{c.avg}</div>
                <div style={{ fontSize: 13, color: "#3fcf8e", fontWeight: 500 }}>{c.hit}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", textAlign: "right" }}>{c.score}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Profile({ id, setPage }) {
  const c = clippers.find(x => x.id === id);
  if (!c) return null;

  return (
    <div style={{ padding: "28px 32px" }}>
      <button onClick={() => setPage("home")} style={{
        display: "inline-flex", alignItems: "center", gap: 6, color: "#888", fontSize: 12,
        cursor: "pointer", background: "none", border: "none", fontFamily: "inherit", marginBottom: 20
      }}>← Back to leaderboard</button>

      <div style={{ background: "#13131f", border: "0.5px solid rgba(255,255,255,0.09)", borderRadius: 16, padding: 24, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 20 }}>
          <Avatar av={c.av} bg={c.bg} c={c.c} size={60} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#fff", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
              {c.name} <TierPill tier={c.tier} />
            </div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 8 }}>{c.handle} · Rank #{c.rank}</div>
            <div style={{ display: "flex", gap: 5 }}>
              {c.niches.map(n => (
                <span key={n} style={{ fontSize: 10, padding: "3px 9px", borderRadius: 20, background: "rgba(255,255,255,0.05)", color: "#888", border: "0.5px solid rgba(255,255,255,0.09)" }}>{n}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 16 }}>
          {[
            ["ClipScore", c.score, "#c4b5fd"],
            ["Video clips", c.clips, "#c4b5fd"],
            ["Hit rate", c.hit, "#c4b5fd"],
            ["Avg views", c.avg, "#c4b5fd"],
            ["Most viewed clip", c.best, "#f5a623"]
          ].map(([label, val, col]) => (
            <div key={label} style={{ background: "#0f0f1e", borderRadius: 10, padding: 12, textAlign: "center", border: "0.5px solid rgba(255,255,255,0.07)" }}>
              <div style={{ fontSize: 17, fontWeight: 600, color: col, marginBottom: 3 }}>{val}</div>
              <div style={{ fontSize: 10, color: "#888" }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Rank bar */}
        <div style={{ background: "#0f0f1e", borderRadius: 10, padding: 14, display: "flex", alignItems: "center", gap: 14, border: "0.5px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: 32, fontWeight: 600, color: "#f5a623" }}>#{c.rank}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: "#888", marginBottom: 6 }}>{c.tier} tier — {c.next}</div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${c.progress}%`, background: "#7c5cfc", borderRadius: 4 }} />
            </div>
          </div>
        </div>

        <button style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%",
          padding: 12, borderRadius: 10, background: "#0f0f1e", color: "#c0c0c0",
          fontSize: 13, fontWeight: 500, border: "0.5px solid rgba(255,255,255,0.09)", cursor: "pointer", marginTop: 16, fontFamily: "inherit"
        }}>𝕏 DM on X to hire</button>
      </div>

      {/* Rates */}
      <div style={{ background: "#13131f", border: "0.5px solid rgba(255,255,255,0.09)", borderRadius: 16, padding: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 14 }}>Rates</div>
        {[
          ["Per clip", c.r1],
          ["Monthly retainer", c.r2],
          ["CPM rate", c.r3],
          ["Availability", c.avail, c.availColor],
          ["Turnaround", c.turn]
        ].map(([label, val, col]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}>
            <span style={{ fontSize: 12, color: "#888" }}>{label}</span>
            <span style={{ fontSize: 13, fontWeight: 500, color: col || "#fff" }}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: "#fff", letterSpacing: -0.5, marginBottom: 3 }}>Welcome back, Zero Latency</h1>
        <p style={{ fontSize: 13, color: "#888" }}>Last updated today · Score refreshes weekly</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

        <DCard>
          <DLabel>Your ClipScore</DLabel>
          <div style={{ fontSize: 52, fontWeight: 600, color: "#c4b5fd", letterSpacing: -2, lineHeight: 1, marginBottom: 6 }}>842</div>
          <div style={{ fontSize: 13, color: "#888" }}>Ranked <b style={{ color: "#f5a623" }}>#1</b> out of 1,204 clippers</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: "#22c55e", marginTop: 6 }}>↑ Up 2 spots this week</div>
        </DCard>

        <DCard>
          <DLabel>Your tier</DLabel>
          <TierPill tier="GOAT" />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#888", margin: "14px 0 5px" }}>
            <span>Score progress</span><span style={{ color: "#a78bfa" }}>842 / 1000</span>
          </div>
          <div style={{ height: 6, background: "rgba(255,255,255,0.06)", borderRadius: 4, overflow: "hidden", marginBottom: 4 }}>
            <div style={{ height: "100%", width: "84%", background: "#7c5cfc", borderRadius: 4 }} />
          </div>
          <div style={{ fontSize: 10, color: "#888" }}>Highest tier achieved</div>
        </DCard>

        <DCard full>
          <DLabel>Score breakdown</DLabel>
          {[
            ["Avg views per clip (40%)", 91, "#7c5cfc", "9.1"],
            ["Hit rate (35%)", 88, "#7c5cfc", "8.8"],
            ["Engagement (15%)", 95, "#7c5cfc", "9.5"],
            ["Recency (10%)", 100, "#22c55e", "10"]
          ].map(([label, w, col, val]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: 11, color: "#888", width: 145, flexShrink: 0 }}>{label}</span>
              <div style={{ flex: 1, height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${w}%`, background: col, borderRadius: 4 }} />
              </div>
              <span style={{ fontSize: 11, fontWeight: 500, color: "#a78bfa", width: 32, textAlign: "right" }}>{val}</span>
            </div>
          ))}
        </DCard>

        <DCard>
          <DLabel>Your stats</DLabel>
          {[
            ["Total video clips", "312"],
            ["Hit rate", "78%", "#22c55e"],
            ["Avg views per clip", "2.4M"],
            ["Total views", "748M"]
          ].map(([l, v, col]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: 12, color: "#888" }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: col || "#fff" }}>{v}</span>
            </div>
          ))}
        </DCard>

        <DCard>
          <DLabel>Most viewed clip</DLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 58, height: 42, background: "#0f0f1e", borderRadius: 8, border: "0.5px solid rgba(255,255,255,0.09)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 18, color: "#888" }}>▶</div>
            <div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 4 }}>xQc insane reaction · 2 days ago</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: "#f5a623", letterSpacing: -0.5 }}>8.1M</div>
              <div style={{ fontSize: 10, color: "#888" }}>views</div>
            </div>
          </div>
        </DCard>

        <DCard full>
          <DLabel>Profile & rates</DLabel>
          {[
            ["Per clip rate", "$90"],
            ["Monthly retainer", "$1,000/mo"],
            ["CPM rate", "$5 CPM"],
            ["Availability", "Open to work", "#22c55e"],
            ["Turnaround time", "24 hours"]
          ].map(([l, v, col]) => (
            <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "0.5px solid rgba(255,255,255,0.06)" }}>
              <span style={{ fontSize: 12, color: "#888" }}>{l}</span>
              <span style={{ fontSize: 13, fontWeight: 500, color: col || "#fff" }}>{v}</span>
            </div>
          ))}
          <button style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6, width: "100%",
            padding: 9, borderRadius: 8, background: "transparent", color: "#888", fontSize: 12,
            fontWeight: 500, border: "0.5px solid rgba(255,255,255,0.09)", cursor: "pointer", marginTop: 12, fontFamily: "inherit"
          }}>✎ Edit profile & rates</button>
        </DCard>

      </div>
    </div>
  );
}

function DCard({ children, full }) {
  return (
    <div style={{
      background: "#13131f",
      border: "0.5px solid rgba(255,255,255,0.09)",
      borderRadius: 14, padding: 18,
      gridColumn: full ? "1 / -1" : undefined
    }}>{children}</div>
  );
}

function DLabel({ children }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 500, color: "#888", textTransform: "uppercase", letterSpacing: 0.8, marginBottom: 14 }}>{children}</div>
  );
}