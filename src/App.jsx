import { useState, useEffect } from "react";

// ── Icons (inline SVGs to avoid lucide-react version issues) ──────────────────
const Icon = ({ d, size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const Icons = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  drone: ["M12 2L2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5", "M2 12l10 5 10-5"],
  sensor: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  cloud: ["M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"],
  settings: ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"],
  alert: ["M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z", "M12 9v4", "M12 17h.01"],
  chevron: "M9 18l6-6-6-6",
  wifi: ["M5 12.55a11 11 0 0 1 14.08 0", "M1.42 9a16 16 0 0 1 21.16 0", "M8.53 16.11a6 6 0 0 1 6.95 0", "M12 20h.01"],
  battery: ["M23 7h-1a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1", "M1 7h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H1z"],
  leaf: "M2 22 16 8M16 2s0 6-6 8c-3 1-6 1-8 5 0 0 4-1 7-4",
  map: ["M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z", "M8 2v16", "M16 6v16"],
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  user: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"],
  seed: ["M12 22V12", "M12 12C12 12 7 10 5 6c3-1 6 1 7 6z", "M12 12c0 0 5-2 7-6-3-1-6 1-7 6z"],
};

// ── Mock data ─────────────────────────────────────────────────────────────────
const drones = [
  { id: 1, x: "28%", y: "35%", battery: 87, status: "active", seeds: 1240 },
  { id: 4, x: "55%", y: "52%", battery: 62, status: "active", seeds: 980 },
  { id: 7, x: "72%", y: "28%", battery: 94, status: "active", seeds: 1540 },
];

const alerts = [
  { id: 1, level: "info", time: "منذ 2 دقيقة", msg: "الطائرة 4 عدّلت مسارها بسبب الرياح الشمالية", drone: "D-04" },
  { id: 2, level: "success", time: "منذ 7 دقائق", msg: "المستشعر IoT-12 رصد رطوبة مثالية للزراعة", drone: "S-12" },
  { id: 3, level: "info", time: "منذ 15 دقيقة", msg: "اكتملت دورة البذر في القطاع B-7", drone: "D-01" },
  { id: 4, level: "warn", time: "منذ 22 دقيقة", msg: "انخفاض درجة حرارة التربة في القطاع A-3", drone: "S-08" },
  { id: 5, level: "success", time: "منذ 31 دقيقة", msg: "إعادة شحن الطائرة 7 اكتملت بنجاح", drone: "D-07" },
];

const sectorData = [
  { sector: "A", seeds: 24000, moisture: 48, health: 92 },
  { sector: "B", seeds: 31500, moisture: 55, health: 88 },
  { sector: "C", seeds: 17200, moisture: 38, health: 79 },
  { sector: "D", seeds: 11800, moisture: 42, health: 85 },
];

const navItems = [
  { key: "dashboard", label: "لوحة التحكم", icon: "dashboard" },
  { key: "drones", label: "أسطول الطائرات", icon: "drone" },
  { key: "sensors", label: "مستشعرات IoT", icon: "sensor" },
  { key: "cloud", label: "Cloud Seeding API", icon: "cloud" },
  { key: "settings", label: "الإعدادات", icon: "settings" },
];

// ── Sub-components ────────────────────────────────────────────────────────────
function PulsingDot({ color = "#10b981" }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span style={{ backgroundColor: color }}
        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50" />
      <span style={{ backgroundColor: color }}
        className="relative inline-flex rounded-full h-2.5 w-2.5" />
    </span>
  );
}

function KpiCard({ icon, label, value, sub, accent = false }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-col gap-3"
      style={{ boxShadow: accent ? "0 0 24px 0 rgba(16,185,129,0.08)" : undefined }}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium tracking-widest text-slate-500 uppercase">{label}</span>
        <span className="p-1.5 rounded-lg bg-slate-800 text-emerald-400">
          <Icon d={Icons[icon]} size={16} />
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold tracking-tight"
          style={{ color: accent ? "#10b981" : "#f1f5f9" }}>{value}</span>
      </div>
      <span className="text-xs text-slate-500">{sub}</span>
      {accent && (
        <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #10b981, transparent)" }} />
      )}
    </div>
  );
}

function DroneMarker({ drone, index }) {
  const [hovered, setHovered] = useState(false);
  const pulse = drone.status === "active";

  return (
    <div
      style={{ left: drone.x, top: drone.y, transform: "translate(-50%,-50%)", zIndex: 10 }}
      className="absolute cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {pulse && (
        <span className="absolute inset-0 rounded-full animate-ping opacity-40"
          style={{ backgroundColor: "#10b981", width: 28, height: 28, top: -4, left: -4 }} />
      )}
      <div className="relative w-5 h-5 rounded-full flex items-center justify-center border-2"
        style={{ backgroundColor: "#0f2a1e", borderColor: "#10b981" }}>
        <span className="text-emerald-400 font-bold" style={{ fontSize: 8 }}>D{drone.id}</span>
      </div>
      {hovered && (
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-xs whitespace-nowrap shadow-xl">
          <div className="text-emerald-400 font-semibold mb-1">Drone-0{drone.id}</div>
          <div className="text-slate-300">🔋 {drone.battery}%</div>
          <div className="text-slate-300">🌱 {drone.seeds.toLocaleString()} بذرة</div>
        </div>
      )}
    </div>
  );
}

function TopoMap() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
      {[...Array(12)].map((_, i) => (
        <ellipse key={i} cx={80 + i * 45} cy={150 + Math.sin(i) * 40}
          rx={120 - i * 5} ry={60 + i * 3}
          fill="none" stroke="#10b981" strokeWidth="0.6" opacity={0.6 - i * 0.04} />
      ))}
      {[...Array(8)].map((_, i) => (
        <ellipse key={`b${i}`} cx={300 + i * 20} cy={80 + i * 15}
          rx={70 + i * 8} ry={40 + i * 4}
          fill="none" stroke="#84cc16" strokeWidth="0.5" opacity={0.4 - i * 0.03} />
      ))}
      {[...Array(10)].map((_, i) => (
        <line key={`g${i}`} x1={i * 60} y1={0} x2={i * 60} y2={300}
          stroke="#1e3a2a" strokeWidth="0.5" />
      ))}
      {[...Array(6)].map((_, i) => (
        <line key={`h${i}`} x1={0} y1={i * 50} x2={600} y2={i * 50}
          stroke="#1e3a2a" strokeWidth="0.5" />
      ))}
    </svg>
  );
}

function HeatMap() {
  const blobs = [
    { cx: "30%", cy: "40%", r: 80, color: "#10b981", opacity: 0.18 },
    { cx: "58%", cy: "55%", r: 65, color: "#34d399", opacity: 0.14 },
    { cx: "74%", cy: "30%", r: 90, color: "#10b981", opacity: 0.16 },
    { cx: "20%", cy: "70%", r: 55, color: "#84cc16", opacity: 0.12 },
  ];
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        {blobs.map((b, i) => (
          <radialGradient key={i} id={`hg${i}`}>
            <stop offset="0%" stopColor={b.color} stopOpacity={b.opacity * 3} />
            <stop offset="100%" stopColor={b.color} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      {blobs.map((b, i) => (
        <ellipse key={i} cx={b.cx} cy={b.cy} rx={`${b.r * 0.14}%`} ry={`${b.r * 0.28}%`}
          fill={`url(#hg${i})`} />
      ))}
    </svg>
  );
}

// ── Main Dashboard ────────────────────────────────────────────────────────────
export default function NamaaDashboard() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [tick, setTick] = useState(0);
  const [seedCount, setSeedCount] = useState(84500);
  const [collapsed, setCollapsed] = useState(false);

  // Live counter
  useEffect(() => {
    const t = setInterval(() => {
      setTick(n => n + 1);
      if (Math.random() > 0.6) setSeedCount(n => n + Math.floor(Math.random() * 3));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  // Live Drone Movement
  const [liveDrones, setLiveDrones] = useState(drones);

  useEffect(() => {
    const moveTimer = setInterval(() => {
      setLiveDrones(current => current.map(drone => ({
        ...drone,
        x: `${Math.min(Math.max(parseFloat(drone.x) + (Math.random() * 0.8 - 0.4), 10), 88)}%`,
        y: `${Math.min(Math.max(parseFloat(drone.y) + (Math.random() * 0.8 - 0.4), 10), 85)}%`,
        battery: drone.battery > 20 ? parseFloat((drone.battery - 0.1).toFixed(1)) : drone.battery,
      })));
    }, 2500);
    return () => clearInterval(moveTimer);
  }, []);

  const kpis = [
    { icon: "seed", label: "إجمالي البذور المزروعة", value: seedCount.toLocaleString("ar"), sub: "↑ 340 بذرة آخر ساعة", accent: true },
    { icon: "drone", label: "الطائرات النشطة", value: "12 / 12", sub: "جميع الطائرات تعمل بكامل طاقتها" },
    { icon: "activity", label: "متوسط رطوبة التربة", value: "42%", sub: "↑ 3% عن القراءة السابقة" },
    { icon: "cloud", label: "البذر السحابي القادم", value: "14 ساعة", sub: "المنطقة: القطاع C-4 وB-2" },
  ];

  return (
    <div dir="rtl" className="flex h-screen w-full overflow-hidden text-slate-200"
      style={{ background: "#050a0e", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col border-l border-slate-800 transition-all duration-300"
        style={{
          width: collapsed ? 64 : 220,
          background: "linear-gradient(180deg, #0a1628 0%, #050a0e 100%)",
          flexShrink: 0,
        }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #10b981, #84cc16)" }}>
            <Icon d={Icons.leaf} size={16} className="text-black" />
          </div>
          {!collapsed && (
            <span className="font-bold text-sm tracking-wide text-emerald-400">نماء</span>
          )}
          <button onClick={() => setCollapsed(c => !c)}
            className="mr-auto text-slate-600 hover:text-slate-300 transition-colors">
            <Icon d={Icons.chevron} size={14}
              className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-2 flex flex-col gap-1">
          {navItems.map(item => (
            <button key={item.key}
              onClick={() => setActiveNav(item.key)}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150 text-right w-full"
              style={{
                background: activeNav === item.key
                  ? "linear-gradient(90deg, rgba(16,185,129,0.15), transparent)"
                  : "transparent",
                color: activeNav === item.key ? "#10b981" : "#64748b",
                borderRight: activeNav === item.key ? "2px solid #10b981" : "2px solid transparent",
              }}>
              <Icon d={Icons[item.icon]} size={17} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* System status */}
        {!collapsed && (
          <div className="m-3 p-3 rounded-lg border border-emerald-900/50"
            style={{ background: "rgba(16,185,129,0.05)" }}>
            <div className="flex items-center gap-2 mb-1">
              <PulsingDot />
              <span className="text-xs text-emerald-400 font-medium">وضع تلقائي نشط</span>
            </div>
            <div className="text-xs text-slate-600">النظام يعمل بكامل طاقته</div>
          </div>
        )}
      </aside>

      {/* ── Main area ── */}
      <div className="flex-1 flex flex-col overflow-hidden relative">

        {/* ── Top Header ── */}
        <header className="flex items-center justify-between px-6 py-3 border-b border-slate-800"
          style={{ background: "rgba(5,10,14,0.95)", backdropFilter: "blur(8px)" }}>
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-100">نماء المستدامة</h1>
              <p className="text-xs text-slate-500">مشروع إعادة التشجير بالطائرات المستقلة</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium"
                style={{ borderColor: "#10b981", background: "rgba(16,185,129,0.08)", color: "#10b981" }}>
                <PulsingDot />
                <span>Autonomous Mode Active</span>
              </div>

              <button className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-all hover:bg-slate-800 text-slate-300 border border-slate-700">
                <Icon d={Icons.cloud} size={14} className="text-sky-400" />
                <span>Sync Weather API</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-slate-500">
                {new Date().toLocaleDateString("ar-SA", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </div>
              <div className="text-xs text-emerald-400 font-mono">
                {new Date().toLocaleTimeString("ar")}
              </div>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center border border-slate-700"
              style={{ background: "rgba(16,185,129,0.1)" }}>
              <Icon d={Icons.user} size={15} className="text-emerald-400" />
            </div>
          </div>
        </header>

        {/* ── Content ── */}
        <main className="flex-1 overflow-y-auto p-5 flex flex-col gap-5"
          style={{ background: "radial-gradient(ellipse at 60% 0%, rgba(16,185,129,0.03) 0%, transparent 60%)" }}>

          {/* KPI Row */}
          <div className="grid grid-cols-4 gap-4">
            {kpis.map((k, i) => <KpiCard key={i} {...k} />)}
          </div>

          {/* Middle row: Map + Sector Stats */}
          <div className="grid gap-4" style={{ gridTemplateColumns: "1fr 280px" }}>

            {/* Live Map */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden"
              style={{ minHeight: 280 }}>
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Icon d={Icons.map} size={15} className="text-emerald-400" />
                  <span className="text-sm font-semibold text-slate-200">خريطة العمليات المباشرة</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-900/40 text-emerald-400 border border-emerald-900">LIVE</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> طائرة نشطة
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400/30 inline-block" /> خريطة حرارة الرطوبة
                  </span>
                </div>
              </div>
              <div className="relative" style={{ height: 240 }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(145deg, #050e0a, #071a10, #050e0a)" }} />
                <TopoMap />
                <HeatMap />
                {[
                  { label: "A", x: "15%", y: "20%" },
                  { label: "B", x: "45%", y: "15%" },
                  { label: "C", x: "70%", y: "65%" },
                  { label: "D", x: "20%", y: "72%" },
                ].map(s => (
                  <span key={s.label}
                    className="absolute text-xs font-mono text-emerald-900 font-bold"
                    style={{ left: s.x, top: s.y, textShadow: "0 0 8px #10b98150" }}>
                    Q-{s.label}
                  </span>
                ))}
                {liveDrones.map((d, i) => <DroneMarker key={d.id} drone={d} index={i} />)}
                <div className="absolute bottom-3 left-3 text-xs text-slate-700 font-mono">◯ N</div>
                <div className="absolute bottom-3 right-3 flex items-end gap-1 text-xs text-slate-700">
                  <div className="w-12 border-b border-slate-700" />
                  <span>500م</span>
                </div>
              </div>
            </div>

            {/* Sector Stats */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 flex flex-col">
              <div className="px-4 py-3 border-b border-slate-800">
                <span className="text-sm font-semibold text-slate-200">إحصائيات القطاعات</span>
              </div>
              <div className="flex-1 p-3 flex flex-col gap-2">
                {sectorData.map(s => (
                  <div key={s.sector} className="p-3 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-emerald-400">القطاع {s.sector}</span>
                      <span className="text-xs text-slate-500">{s.seeds.toLocaleString("ar")} بذرة</span>
                    </div>
                    <div className="flex gap-2 text-xs text-slate-500 mb-1.5">
                      <span>💧 {s.moisture}%</span>
                      <span>🌿 {s.health}%</span>
                    </div>
                    <div className="h-1 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${s.health}%`,
                          background: "linear-gradient(90deg, #10b981, #84cc16)",
                        }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom row: YOLO + Alerts */}
          <div className="grid grid-cols-2 gap-4">

            {/* YOLO Vision Feed */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-900">YOLO v8</span>
                  <span className="text-sm font-semibold text-slate-200">تحليل التضاريس الحي</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <PulsingDot color="#ef4444" />
                  <span className="text-xs text-red-400 font-medium">REC</span>
                </div>
              </div>
              <div className="relative" style={{ height: 180 }}>
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(135deg, #051a0c 0%, #0a2a14 40%, #061510 100%)" }}>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="absolute w-full border-t border-emerald-950 opacity-40"
                      style={{ top: `${12.5 * (i + 1)}%` }} />
                  ))}
                  <div className="absolute border border-emerald-400 opacity-70 rounded"
                    style={{ left: "18%", top: "22%", width: "22%", height: "35%" }}>
                    <span className="absolute -top-4 left-0 text-xs text-emerald-400 font-mono bg-slate-900 px-1">منطقة خضراء 94%</span>
                  </div>
                  <div className="absolute border border-lime-400 opacity-60 rounded"
                    style={{ left: "54%", top: "38%", width: "28%", height: "30%" }}>
                    <span className="absolute -top-4 left-0 text-xs text-lime-400 font-mono bg-slate-900 px-1">تربة رطبة 87%</span>
                  </div>
                  <div className="absolute border border-yellow-400 opacity-50 rounded"
                    style={{ left: "72%", top: "10%", width: "18%", height: "25%" }}>
                    <span className="absolute -top-4 left-0 text-xs text-yellow-400 font-mono bg-slate-900 px-1">جافة 61%</span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-6 h-px bg-emerald-400" />
                    <div className="absolute w-px h-6 bg-emerald-400" />
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 px-4 py-2 flex items-center justify-between"
                  style={{ background: "rgba(5,10,14,0.85)", backdropFilter: "blur(4px)" }}>
                  <span className="text-xs font-mono text-slate-400">الطائرة D-07 • الارتفاع: 42م</span>
                  <span className="text-xs font-mono text-emerald-400">FPS: 24 • conf: 0.91</span>
                </div>
              </div>
            </div>

            {/* System Alerts */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 flex flex-col">
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Icon d={Icons.alert} size={15} className="text-yellow-400" />
                  <span className="text-sm font-semibold text-slate-200">تنبيهات النظام</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                  {alerts.length} إشعار
                </span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-slate-800/50">
                {alerts.map(a => {
                  const colors = {
                    info: { dot: "#3b82f6", text: "#93c5fd", bg: "rgba(59,130,246,0.05)" },
                    success: { dot: "#10b981", text: "#6ee7b7", bg: "rgba(16,185,129,0.05)" },
                    warn: { dot: "#f59e0b", text: "#fcd34d", bg: "rgba(245,158,11,0.05)" },
                  }[a.level];
                  return (
                    <div key={a.id} className="flex gap-3 px-4 py-3 hover:bg-slate-800/30 transition-colors"
                      style={{ background: colors.bg }}>
                      <div className="mt-1 flex-shrink-0">
                        <span className="block w-2 h-2 rounded-full mt-0.5" style={{ backgroundColor: colors.dot }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-300 leading-relaxed">{a.msg}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-mono" style={{ color: colors.text }}>{a.drone}</span>
                          <span className="text-xs text-slate-600">{a.time}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer metric bar */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 px-6 py-3 flex items-center justify-between">
            {[
              { label: "اتصال API", val: "99.9%", color: "#10b981" },
              { label: "دقة YOLO", val: "91.4%", color: "#10b981" },
              { label: "بيانات IoT", val: "48 / 50 نشط", color: "#84cc16" },
              { label: "استهلاك الطاقة", val: "2.4 كيلوواط", color: "#f59e0b" },
              { label: "مدة التشغيل", val: "99.8%", color: "#10b981" },
            ].map((m, i) => (
              <div key={i} className="text-center">
                <div className="text-xs text-slate-500 mb-0.5">{m.label}</div>
                <div className="text-sm font-semibold font-mono" style={{ color: m.color }}>{m.val}</div>
              </div>
            ))}
          </div>

        </main>

        {/* ── Allam Smart Assistant FAB ── */}
        <button className="absolute bottom-6 right-6 w-14 h-14 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4)] flex items-center justify-center hover:scale-110 transition-transform z-50 border-2 border-emerald-400"
          style={{ background: "linear-gradient(135deg, #0f172a, #064e3b)" }}
          title="Ask Namaa (Powered by Allam LLM)">
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"></span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </button>

      </div>
    </div>
  );
}