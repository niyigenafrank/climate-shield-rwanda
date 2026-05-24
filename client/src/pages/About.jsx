import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { t } from "../data/translations";
import { ROUTES } from "../utils/constants";
import Footer from "../components/Footer";

const SATELLITE_ICON = <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75h.007v.008H12V6.75z" /></svg>;
const AI_ICON = <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" /></svg>;
const ALERT_ICON = <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>;
const USERS_ICON = <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>;
const GLOBE_ICON = <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>;

const steps = [
  {
    icon: SATELLITE_ICON,
    key: "satellite",
    title: "1. Satellite Detection",
    titleRw: "1. Gusuzuma Satelite",
    desc: "Multi-spectral satellites scan Rwanda's 26,338 km² terrain every 30 minutes. Infrared and radar sensors detect temperature shifts, water levels, vegetation changes, and atmospheric anomalies in real time.",
    descRw: "Satelite zisuzuma agace k'u Rwanda ka 26,338 km² buri minota 30. Sensor z'ubushyuhe n'iz'amazi zimenya ihinduka ry'ubushyuhe, urwego rw'amazi, imihindagurikire y'ibimera, n'ibidasanzwe mu kirere.",
  },
  {
    icon: AI_ICON,
    key: "ai",
    title: "2. AI Analysis",
    titleRw: "2. Isesengura rya AI",
    desc: "Deep learning models trained on 15 years of Rwandan climate data classify each anomaly. The engine assigns severity levels (Low, Medium, High, Critical) and confidence scores with 97.3% accuracy.",
    descRw: "Modeli z'ubwenge bw'ikoranabuhanga zatojwe ku makuru y'imyaka 15 y'ikirere cy'u Rwanda zishyira mu byiciro buri kintu kidasanzwe. Ziha urwego rw'akaga (Ntoya, Hagati, Nyinshi, Mbi cyane) n'amanota y'ukwizerwa afite 97.3% by'ukuri.",
  },
  {
    icon: ALERT_ICON,
    key: "alert",
    title: "3. Alert Dispatch",
    titleRw: "3. Kohereza Impuruza",
    desc: "Critical alerts are instantly pushed via SMS to affected communities and routed to the appropriate government authority (REMA, MINEMA, RAB) through the dispatch system — all within 60 seconds.",
    descRw: "Impuruza zikomeye zohererezwa ako kanya abaturage babishinzwe biciye kuri SMS, zikanageza ku nzego z'ibanze (REMA, MINEMA, RAB) biciye muri sisitemu yo kohereza — byose mu masegonda 60.",
  },
  {
    icon: USERS_ICON,
    key: "report",
    title: "4. Citizen Confirmation",
    titleRw: "4. Kwemeza kw'Abaturage",
    desc: "Trained citizen reporters in all 30 districts validate alerts on the ground — uploading photos, GPS coordinates, and descriptions. Their input refines AI predictions and closes the feedback loop.",
    descRw: "Abaturage batojwe mu turere 30 twose bemeza impuruza ku butaka — bakoresha amafoto, GPS, n'ibisobanuro. Ibyo babivuga bituma AI itunganya ibyo iteganya.",
  },
  {
    icon: GLOBE_ICON,
    key: "action",
    title: "5. Coordinated Response",
    titleRw: "5. Igikorwa ku bufatanye",
    desc: "Government agencies receive a unified dashboard with real-time data, AI predictions, and citizen reports. Resources are deployed efficiently — reducing response time by up to 60%.",
    descRw: "Inzego z'ibanze zibona ikibaho kimwe gifite amakuru y'ibihe byose, ibiteganijwe na AI, na raporo z'abaturage. Ibikoresho bikoreshwa neza — bigabanya igihe cyo gutanga igisubizo kugeza kuri 60%.",
  },
];

const capabilities = [
  {
    icon: <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75h.007v.008H12V6.75z" /></svg>,
    key: "satellite",
    title: "Orbital Satellite Imaging",
    titleRw: "Ifoto ya Satelite",
    desc: "High-resolution multi-spectral imagery across all 26,338 km² of Rwanda. Detects deforestation, flooding, drought, and erosion.",
    descRw: "Amafoto meza ya satelite mu gace kose k'u Rwanda. Amenya gutema amashyamba, umwuzure, amapfa, n'isuri.",
    metric: "48 passes/day",
  },
  {
    icon: <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" /></svg>,
    key: "ai",
    title: "AI Detection Engine",
    titleRw: "Moteri ya AI",
    desc: "Deep learning models trained on 15 years of climate data. Classifies anomalies in real time, 24/7.",
    descRw: "Modeli z'ubwenge bw'ikoranabuhanga zatojwe ku makuru y'imyaka 15. Zishyira mu byiciro ibidasanzwe mu gihe nyacyo, 24/7.",
    metric: "97.3% accuracy",
  },
  {
    icon: <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75h.007v.008H12V6.75z" /></svg>,
    key: "sms",
    title: "SMS Alert Network",
    titleRw: "Urusobe rwa SMS",
    desc: "Instant SMS notifications to citizens and authorities, localized by region and severity.",
    descRw: "Ubutumwa bwa SMS ako kanya ku baturage n'abayobozi, bukurikije akarere n'urwego rw'akaga.",
    metric: "60-sec delivery",
  },
  {
    icon: <svg className="w-8 h-8 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>,
    key: "reporting",
    title: "Citizen Reporting",
    titleRw: "Raporo y'Abaturage",
    desc: "Upload photos or use your camera to report climate issues. Geotagged, AI-analyzed, routed to the correct authority.",
    descRw: "Ohereza amafoto cyangwa ukoreshe kamera yawe kugirango umenyeshe ikibazo cy'ikirere. Bikozwe na GPS, bisuzumwa na AI, bigeze ku nzego zibishinzwe.",
    metric: "12,450 reporters",
  },
];

const milestones = [
  { year: "2020", title: "Founded", titleRw: "Byashinzwe", desc: "Climate Rwanda Shield was established by Rwandan climate scientists, engineers, and policy advisors.", descRw: "Climate Rwanda Shield yashinzwe n'impuguke z'ikirere, injeniyeri, n'abanajuri ba politiki." },
  { year: "2022", title: "Satellite Integration", titleRw: "Guhuza Satelite", desc: "Integrated real-time feeds from NASA and ESA satellites for comprehensive climate monitoring.", descRw: "Hahuwe amakuru y'ibihe byose aturutse kuri satelite za NASA na ESA mu gukurikirana ikirere." },
  { year: "2024", title: "AI Launch", titleRw: "AI Itangijwe", desc: "Deployed proprietary AI detection engine with 97.3% accuracy in identifying climate events.", descRw: "Moteri ya AI yatanzwe ifite 97.3% by'ukuri mu kumenya ibintu by'ikirere." },
  { year: "2025", title: "Citizen Network", titleRw: "Urusobe rw'Abaturage", desc: "Expanded to 12,000+ trained citizen reporters across all 30 districts with SMS alert delivery under 60 seconds.", descRw: "Yaguye kugeza kuri 12,000+ abaturage batojwe mu turere 30 twose, ubutumwa bw'impuruza bukageza munsi y'amasegonda 60." },
  { year: "2026", title: "National Mandate", titleRw: "Iteka ry'Igihugu", desc: "Designated as Rwanda's official national climate early warning platform by REMA.", descRw: "Yagizwe urubuga rw'igihugu rwo kurebera kure ikirere na REMA." },
];

const About = () => {
  const { lang } = useLanguage();
  const isRw = lang === "KIN";

  return (
    <div className="bg-slate-950 text-white">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: "radial-gradient(circle at 25% 25%, #10B981 0%, transparent 50%), radial-gradient(circle at 75% 75%, #10B981 0%, transparent 50%)",
        }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider mb-5 border border-emerald-500/40 bg-emerald-900/40 text-emerald-400">
            {isRw ? "UKO SISITEMU IKORA" : "HOW THE SYSTEM WORKS"}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5 leading-tight">
            {isRw ? "Kurinda Ikirere" : "Climate Protection"}
            <br />
            <span className="text-emerald-400">{isRw ? "bwa Leta ya Rwanda" : "for Our Future"}</span>
          </h1>
          <p className="text-sm max-w-2xl mx-auto leading-relaxed text-slate-400">
            {isRw
              ? "Uru rubuga rukoresha satelite, ubwenge bw'ikoranabuhanga (AI), n'abaturage kugirango rukureho, rusuzume, kandi rutware ibyago by'ikirere mu Rwanda — byose mu gihe nyacyo."
              : "This platform combines satellite technology, artificial intelligence, and citizen engagement to detect, analyze, and respond to climate threats across Rwanda — all in real time."}
          </p>
        </div>
      </section>

      {/* ── How It Works Steps ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            {isRw ? "Uko bikora" : "How It Works"}
          </h2>
          <p className="text-sm max-w-xl mx-auto text-slate-400">
            {isRw
              ? "Kuva satellite igera ku gikorwa ku butaka — menya uko sisitemu yacu ikurikirana, isuzuma, kandi itanga ibisubizo ku byago by'ikirere."
              : "From satellite to action — learn how our system detects, analyzes, and responds to climate threats."}
          </p>
        </div>
        <div className="grid md:grid-cols-5 gap-4">
          {steps.map((step, i) => (
            <div key={step.key}
              className="rounded-xl border p-5 text-center transition-all duration-300 hover:-translate-y-1 bg-slate-900 border-slate-800">
              <div className="text-3xl mb-3">{step.icon}</div>
              <h3 className="text-sm font-bold mb-2">{isRw ? step.titleRw : step.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400">
                {isRw ? step.descRw : step.desc}
              </p>
              {i < steps.length - 1 && (
                <div className="hidden md:block mt-3 text-emerald-400">
                  <svg className="w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Core Capabilities ── */}
      <section className="bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
              {isRw ? "Ubushobozi bw'ibanze" : "Core Capabilities"}
            </h2>
            <p className="text-sm max-w-xl mx-auto text-slate-400">
              {isRw ? "Ibyo sisitemu yacu ikora kugirango ikureho, isuzume, kandi itange ibisubizo ku byago by'ikirere." : "What our system does to detect, analyze, and respond to climate threats."}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {capabilities.map((item) => (
              <div key={item.key}
                className="rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1 bg-slate-900 border-slate-800">
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-sm font-bold mb-2">{isRw ? item.titleRw : item.title}</h3>
                <p className="text-xs leading-relaxed mb-5 text-slate-400">
                  {isRw ? item.descRw : item.desc}
                </p>
                <div className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-900/40 text-emerald-400">
                  {item.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Journey Timeline ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            {isRw ? "Ingendo yacu" : "Our Journey"}
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-0.5 bg-emerald-900/40" />
          {milestones.map((m, i) => (
            <div key={m.year}
              className={`relative flex items-start gap-8 mb-16 last:mb-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
              <div className="hidden md:block flex-1" />
              <div className="relative flex-shrink-0 w-10 flex justify-center">
                <div className="w-5 h-5 rounded-full z-10 flex items-center justify-center ring-4 ring-slate-950 bg-emerald-500">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <div className="rounded-xl border p-5 bg-slate-900 border-slate-800">
                  <div className="text-xs font-bold tracking-wider mb-1 text-emerald-400">{m.year}</div>
                  <h4 className="text-base font-bold mb-1">{isRw ? m.titleRw : m.title}</h4>
                  <p className="text-sm leading-relaxed text-slate-400">{isRw ? m.descRw : m.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="border-t border-slate-800 text-center px-4 py-20">
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
          {isRw ? "Witabira urugamba" : "Join the Mission"}
        </h2>
        <p className="text-sm max-w-lg mx-auto mb-8 text-slate-400">
          {isRw
            ? "Ushobora kuba urugamba rwo kurengera ikirere. Tangira ubu."
            : "Be part of the climate protection network. Start now."}
        </p>
        <Link to={ROUTES.DASHBOARD}
          className="inline-flex items-center space-x-2 text-white px-6 py-3 rounded-full text-sm font-semibold transition-all hover:opacity-90 bg-emerald-500">
          <span>{isRw ? "Injira muri Sisitemu" : "Access System"}</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
          </svg>
        </Link>
      </section>

      <Footer />
    </div>
  );
};

export default About;