import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import homeBg from "../assets/images/home.jpg";
import deforestationImg from "../assets/images/defforestation.jpg";
import floodingImg from "../assets/images/flooding.jpg";
import airqualityImg from "../assets/images/airquality.jpg";
import droughtImg from "../assets/images/drougth.png";
import liveImg from "../assets/images/live.jpg";
import Footer from "../components/Footer";
import { ROUTES } from "../utils/constants";
import { useLanguage } from "../context/LanguageContext";

const stats = [
  { value: "2,500+", label: "SENSORS DEPLOYED" },
  { value: "24/7", label: "MONITORING" },
  { value: "97.3%", label: "ACCURACY" },
];

const INCIDENT_IMAGES = {
  "Northern Deforestation": deforestationImg,
  "Western Basin Flooding": floodingImg,
  "Eastern Drought Zone": droughtImg,
  "Kigali Air Quality": airqualityImg,
};

const Home = () => {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
    <div className="min-h-screen overflow-hidden relative" style={{ background: "radial-gradient(ellipse at 50% 100%, #0B1A2E 0%, #030712 70%)" }}>
      {/* Earth background across lower half */}
      <div className="absolute bottom-0 left-0 right-0 h-[60vh] pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${homeBg})`, maskImage: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)", WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)" }}
        />
        {/* Radar sweep overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
          <div className="absolute inset-0 rounded-full border border-emerald-500/10" />
          <div className="absolute inset-[15%] rounded-full border border-emerald-500/15" />
          <div className="absolute inset-[30%] rounded-full border border-emerald-500/20" />
          <div className="absolute inset-0 animate-[radarSpin_4s_linear_infinite]">
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[1px] origin-left bg-gradient-to-r from-emerald-400/0 via-emerald-400/60 to-emerald-400/0" style={{ transform: "rotate(0deg)" }} />
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[1px] origin-left bg-gradient-to-r from-emerald-400/0 via-emerald-400/30 to-emerald-400/0" style={{ transform: "rotate(120deg)" }} />
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[1px] origin-left bg-gradient-to-r from-emerald-400/0 via-emerald-400/30 to-emerald-400/0" style={{ transform: "rotate(240deg)" }} />
          </div>
          {/* Sweeping wedge */}
          <div className="absolute inset-0 animate-[radarSpin_4s_linear_infinite] overflow-hidden rounded-full">
            <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] origin-left" style={{ background: "linear-gradient(to right, rgba(16,185,129,0.08), transparent)", transform: "rotate(-45deg)" }} />
          </div>
        </div>
      </div>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center">
        {/* Mouse-tracking glow */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full blur-[200px] pointer-events-none transition-all duration-1000"
          style={{
            left: `${mousePos.x}%`,
            top: `${mousePos.y}%`,
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(16,185,129,0.06), transparent 70%)",
          }}
        />

        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        {/* Scanning line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent animate-[scanLine_4s_linear_infinite]" />
        </div>

        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Live badge */}
              <div className="inline-flex items-center space-x-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5">
                <img src={liveImg} alt="Live" className="h-8 w-8 rounded-full object-cover" />
                <span className="text-xs font-medium text-emerald-400 tracking-wide">LIVE — SATELLITE FEED ACTIVE</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                <span className="text-white">Climate</span>{" "}
                <span className="text-emerald-400">Protection</span>
                <br />
                <span className="text-white/80">for Our Future</span>
              </h1>

              <p className="text-base text-gray-400 max-w-lg leading-relaxed">
                Advanced climate monitoring and early warning system protecting Rwanda's communities and ecosystems through real-time satellite data and AI-powered insights.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Link
                  to={ROUTES.DASHBOARD}
                  className="group inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-3 rounded-full text-sm font-medium transition-all"
                >
                  <span>Access System</span>
                  <svg className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
                  </svg>
                </Link>
              </div>

              {/* 3-column stats */}
              <div className="grid grid-cols-3 gap-6 pt-4">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-emerald-400">{s.value}</div>
                    <div className="text-[11px] text-gray-500 tracking-widest mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
            </div>

            {/* Right Column — Dashboard Cards */}
            <div className="space-y-4">
              {/* Top large card — Thermal Scan */}
              <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/[0.08] hover:border-emerald-500/30 transition-all duration-500">
                {/* Green glow behind card */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-emerald-500/10 rounded-full blur-[60px]" />
                <div className="relative p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-sm">🛰️</span>
                      <div>
                        <div className="text-sm font-bold text-white">Thermal Scan</div>
                        <div className="text-[10px] text-gray-500">Rwanda · Real-time</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE
                    </span>
                  </div>
                  <div className="h-24 rounded-lg border border-white/[0.08] overflow-hidden relative">
                    <img src={liveImg} alt="Thermal satellite view" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <div className="relative h-full flex items-end p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg"></span>
                        <span className="text-xl font-bold text-emerald-300">27.3°C</span>
                        <span className="text-xs text-white/60">Kigali</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="text-center">
                      <div className="text-xs font-bold text-white">82%</div>
                      <div className="text-[9px] text-gray-500">Humidity</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-bold text-white">12 km/h</div>
                      <div className="text-[9px] text-gray-500">Wind</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs font-bold text-white">0.3mm</div>
                      <div className="text-[9px] text-gray-500">Rain</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Small cards row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 hover:border-emerald-500/30 transition-colors">
                  <div className="text-lg mb-1"></div>
                  <div className="text-xs font-bold text-white">Flood Risk</div>
                  <div className="text-[10px] text-yellow-400">Moderate</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 hover:border-emerald-500/30 transition-colors">
                  <div className="text-lg mb-1"></div>
                  <div className="text-xs font-bold text-white">Vegetation</div>
                  <div className="text-[10px] text-emerald-400">Healthy</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 hover:border-emerald-500/30 transition-colors">
                  <div className="text-lg mb-1"></div>
                  <div className="text-xs font-bold text-white">UV Index</div>
                  <div className="text-[10px] text-orange-400">6.2 High</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-3 hover:border-emerald-500/30 transition-colors">
                  <div className="text-lg mb-1"></div>
                  <div className="text-xs font-bold text-white">Air Quality</div>
                  <div className="text-[10px] text-emerald-400">42 Good</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

      {/* Climate Incidents Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#F8FAFC" }}>
            <div className="max-w-7xl mx-auto">
              {/* Top Row — 4 Metric Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { value: "14.2M", label: "Citizens Protected", icon: (
                    <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                  )},
                  { value: "3,921", label: "SMS Alerts Sent", icon: (
                    <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
                    </svg>
                  )},
                  { value: "1,284", label: "AI Analyses Today", icon: (
                    <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                  )},
                  { value: "4", label: "Gov. Authorities Connected", icon: (
                    <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                    </svg>
                  )},
                ].map((item, i) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300 group"
                    style={{ animation: `fadeInUp 0.5s ease-out ${0.05 + i * 0.08}s both` }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors duration-300">
                      {item.icon}
                    </div>
                    <div className="text-3xl font-extrabold text-[#0F172A]">{item.value}</div>
                    <div className="text-sm text-[#6B7280] mt-1">{item.label}</div>
                  </div>
                ))}
              </div>

              {/* Bottom — Centered Header */}
              <div className="text-center max-w-3xl mx-auto mt-20">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-[0.15em]">
                  SATELLITE DETECTED
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#0F172A] leading-tight mt-5">
                  Climate Incidents Detected
                </h2>
                <p className="text-sm text-[#6B7280] mt-4 max-w-xl mx-auto leading-relaxed">
                  Our satellite network continuously scans Rwanda's terrain, identifying and classifying
                  environmental changes with precision to enable rapid response.
                </p>
              </div>
            </div>
          </section>

          {/* Climate Incidents Dashboard */}
          <section className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#F8FAFC" }}>
            <div className="max-w-7xl mx-auto">
              {/* 4-column Incident Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    title: "Northern Deforestation",
                    location: "Rulindo District",
                    desc: "Satellite imagery confirms 2.4 km² of forest loss. Automated alert dispatched to local authorities for verification and intervention.",
                    severity: "Critical",
                    status: "Under Investigation",
                    date: "May 13, 2026",
                    badgeClass: "bg-red-500",
                    statusClass: "text-red-600",
                    statusBg: "bg-red-50",
                    imageGradient: "from-emerald-900/60 via-green-800/40 to-green-900/30",
                    dots: [
                      { size: 2, x: 55, y: 35, color: "bg-red-400" },
                      { size: 1.5, x: 70, y: 50, color: "bg-red-400" },
                      { size: 1, x: 40, y: 60, color: "bg-yellow-400" },
                    ],
                  },
                  {
                    title: "Western Basin Flooding",
                    location: "Western Province",
                    desc: "Rising water levels detected along major riverways. Evacuation protocols activated for 12 downstream communities.",
                    severity: "High",
                    status: "Government Alerted",
                    date: "May 12, 2026",
                    badgeClass: "bg-orange-500",
                    statusClass: "text-orange-600",
                    statusBg: "bg-orange-50",
                    imageGradient: "from-blue-900/60 via-cyan-800/40 to-blue-900/30",
                    dots: [
                      { size: 2, x: 40, y: 45, color: "bg-cyan-400" },
                      { size: 1.5, x: 60, y: 55, color: "bg-blue-400" },
                    ],
                  },
                  {
                    title: "Eastern Drought Zone",
                    location: "Kayonza District",
                    desc: "Prolonged dry spell affecting 8,400 hectares of cropland. Soil moisture levels at critical low of 12%.",
                    severity: "Medium",
                    status: "Monitoring",
                    date: "May 11, 2026",
                    badgeClass: "bg-yellow-500",
                    statusClass: "text-yellow-700",
                    statusBg: "bg-yellow-50",
                    imageGradient: "from-amber-900/60 via-yellow-800/40 to-amber-900/30",
                    dots: [
                      { size: 1.5, x: 50, y: 40, color: "bg-yellow-400" },
                      { size: 1, x: 65, y: 60, color: "bg-yellow-400" },
                    ],
                  },
                  {
                    title: "Kigali Air Quality",
                    location: "Kigali City",
                    desc: "AQI levels returned to moderate range (65) following industrial emission controls. All health advisories have been lifted.",
                    severity: "Resolved",
                    status: "Resolved",
                    date: "May 10, 2026",
                    badgeClass: "bg-green-500",
                    statusClass: "text-green-600",
                    statusBg: "bg-green-50",
                    imageGradient: "from-slate-700/60 via-gray-600/40 to-slate-800/30",
                    dots: [
                      { size: 1.5, x: 45, y: 50, color: "bg-emerald-400" },
                    ],
                  },
                ].map((incident, i) => (
                  <div
                    key={incident.title}
                    className="bg-white rounded-2xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.1)] transition-all duration-300 group"
                    style={{ animation: `fadeInUp 0.5s ease-out ${0.05 + i * 0.1}s both` }}
                  >
                    {/* Image area */}
                    <div className="relative h-36 overflow-hidden">
                      {INCIDENT_IMAGES[incident.title] ? (
                        <img src={INCIDENT_IMAGES[incident.title]} alt={incident.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className={`absolute inset-0 bg-gradient-to-br ${incident.imageGradient}`}>
                          {incident.dots.map((d, j) => (
                            <div
                              key={j}
                              className={`absolute rounded-full ${d.color} ${d.size === 2 ? "w-2 h-2" : d.size === 1.5 ? "w-1.5 h-1.5" : "w-1 h-1"} opacity-60`}
                              style={{ left: `${d.x}%`, top: `${d.y}%` }}
                            />
                          ))}
                          <div className="absolute inset-0 opacity-[0.08]" style={{
                            backgroundImage: "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                            backgroundSize: "16px 16px",
                          }} />
                        </div>
                      )}
                      {/* Severity pill */}
                      <div className={`absolute top-3 left-3 ${incident.badgeClass} text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full`}>
                        {incident.severity}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      {/* Location */}
                      <div className="flex items-center space-x-1 text-xs text-[#6B7280] mb-1.5">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                        </svg>
                        <span>{incident.location}</span>
                      </div>

                      <h3 className="text-base font-bold text-[#0F172A] mb-1.5">{incident.title}</h3>
                      <p className="text-sm text-[#6B7280] leading-relaxed mb-4 line-clamp-2">{incident.desc}</p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className={`inline-flex items-center space-x-1.5 ${incident.statusBg} ${incident.statusClass} text-[11px] font-semibold px-2.5 py-1 rounded-full`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${incident.badgeClass}`} />
                          <span>{incident.status}</span>
                        </div>
                        <span className="text-[11px] text-gray-400">{incident.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trusted by Rwanda's Authorities — Testimonials */}
              <div className="text-center max-w-3xl mx-auto mt-20 mb-14">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-semibold tracking-[0.15em]">
                  GOVERNMENT ENDORSED
                </span>
                <h2 className="text-4xl sm:text-5xl font-bold text-[#0F172A] leading-tight mt-5">
                  Trusted by Rwanda's Authorities
                </h2>
                <p className="text-sm text-[#6B7280] mt-4 max-w-xl mx-auto leading-relaxed">
                  Our platform is officially endorsed by national and regional government bodies,
                  providing verified data that powers critical climate decision-making across Rwanda.
                </p>
              </div>

              {/* Testimonial Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                name: "Dr. Emmanuel Nkusi",
                role: "Chief Climate Scientist",
                agency: "Rwanda Environment Management Authority",
                quote: "This platform has transformed how we monitor and respond to environmental threats. The real-time satellite data is incredibly accurate and has become indispensable for our early warning systems.",
                avatar: "EN",
                avatarBg: "bg-emerald-600",
              },
              {
                name: "Alice Mugisha",
                role: "Director of Digital Innovation",
                agency: "Ministry of ICT and Innovation",
                quote: "Integrating AI-powered analytics with citizen reporting creates a complete picture of our climate landscape. This is exactly the kind of innovation Rwanda needs to build climate resilience.",
                avatar: "AM",
                avatarBg: "bg-blue-600",
              },
              {
                name: "Col. Jean-Baptiste Habimana",
                role: "Head of Geospatial Intelligence",
                agency: "Rwanda Space Agency",
                quote: "The satellite integration capabilities are world-class. We've been able to cross-reference our own orbital data with the platform's analysis, achieving unprecedented accuracy in threat detection.",
                avatar: "JH",
                avatarBg: "bg-amber-600",
              },
            ].map((person, i) => (
              <div
                key={person.name}
                className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.08)] transition-all duration-300"
                style={{ animation: `fadeInUp 0.5s ease-out ${0.1 + i * 0.12}s both` }}
              >
                {/* Avatar + Identity */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`w-12 h-12 rounded-full ${person.avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                    {person.avatar}
                  </div>
                  <div>
                    <div className="text-base font-bold text-[#0F172A]">{person.name}</div>
                    <div className="text-xs text-emerald-600 font-medium">{person.role}</div>
                    <div className="text-[11px] text-[#6B7280] mt-0.5">{person.agency}</div>
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm text-[#6B7280] leading-relaxed italic mb-4">
                  &ldquo;{person.quote}&rdquo;
                </p>

                {/* Stars + Verified */}
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-0.5">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-[11px] text-[#6B7280] font-medium">Verified Authority</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA — Join the Shield */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110 animate-[slowZoom_20s_ease-in-out_infinite_alternate]"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/20 to-transparent" />
        </div>

        {/* Subtle overlay pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        <div className="relative max-w-3xl mx-auto text-center z-10">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight">
            JOIN THE SHIELD
          </h2>
          <p className="text-base text-white/70 mt-5 max-w-lg mx-auto leading-relaxed">
            Be part of Rwanda's climate defense network. Whether you're a citizen on the ground
            or an authority managing response, your action starts here.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            {/* Primary CTA */}
            <Link
              to={ROUTES.DASHBOARD}
              className="group inline-flex items-center space-x-3 bg-black hover:bg-gray-900 text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all"
            >
              <span className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.16a15.53 15.53 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                </svg>
              </span>
              <span>Get Started</span>
              <svg className="w-4 h-4 text-white/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            </Link>

            {/* Secondary CTA */}
            <Link
              to={ROUTES.ABOUT}
              className="group inline-flex items-center space-x-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-7 py-3.5 rounded-full text-sm font-semibold transition-all"
            >
              <svg className="w-4 h-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
              </svg>
              <span>Learn More</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {/* Keyframes */}
      <style>{`
        @keyframes scanLine {
          0% { top: -2px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes radarSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes bob {
          0%, 100% { transform: translate(-50%, 0px); }
          50% { transform: translate(-50%, 6px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slowZoom {
          0% { transform: scale(1.1); }
          100% { transform: scale(1.15); }
        }
      `}</style>
    </>
  );
};

export default Home;
