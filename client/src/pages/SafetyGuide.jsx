import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ROUTES } from "../utils/constants";
import { t } from "../data/translations";

const SAFETY_TIPS = [
  {
    id: "flood",
    icon: "🌊",
    title: "Flood Safety",
    titleRw: "Umutekano mu mwuzure",
    severity: "high",
    instructions: [
      "Move to higher ground immediately",
      "Avoid walking or driving through flood waters",
      "Disconnect electrical appliances",
      "Store drinking water and food",
      "Keep emergency documents in waterproof bag",
      "Listen to local authorities for evacuation orders",
    ],
    instructionsRw: [
      "Mwihutire kujya ahari hejuru",
      "Mwirinde kugenda cyangwa gutwara mu mazi y'umwuzure",
      "Muhagarike ibikoresho by'amashanyarazi",
      "Mubike amazi yo kunywa n'ibiribwa",
      "Mubike inyandiko z'ibanze mu mufuka utemba amazi",
      "Mutege amatwi abayobozi babashakisha",
    ],
  },
  {
    id: "storm",
    icon: "⛈️",
    title: "Storm Safety",
    titleRw: "Umutekano mu muyaga",
    severity: "high",
    instructions: [
      "Stay indoors and away from windows",
      "Secure loose outdoor objects",
      "Unplug electronic devices",
      "Charge phones and power banks",
      "Keep emergency kit ready",
      "Avoid using landline phones during lightning",
    ],
    instructionsRw: [
      "Mugume mu nzu kandi mwirinde kurya amadirishya",
      "Mugume neza ibikoresho byo hanze",
      "Muhagarike ibikoresho bya elegitoroniki",
      "Mushakure telefoni na power bank",
      "Mutege amatwi ibikoresho by'ikiza",
      "Mwirinde gukoresha telefoni mu gihe cy'inkuba",
    ],
  },
  {
    id: "heatwave",
    icon: "🔥",
    title: "Heatwave Safety",
    titleRw: "Umutekano mu bushyuhe",
    severity: "medium",
    instructions: [
      "Stay hydrated - drink plenty of water",
      "Avoid outdoor activities between 11am-3pm",
      "Wear lightweight, light-colored clothing",
      "Use fans or cool cloths to lower body temperature",
      "Check on elderly and vulnerable neighbors",
      "Never leave children or pets in parked vehicles",
    ],
    instructionsRw: [
      "Munwe amazi menshi",
      "Mwirinde ibikorwa byo hanze hagati ya 11h-15h",
      "Mwambare imyambaro yoroheje",
      "Mukoreshe fani cyangwa imyenda itose kugirango mugabanye ubushyuhe",
      "Murebe abageze mu zabukuru",
      "Ntimukigire abana cyangwa ibyo mu nzu mu modoka zihagaze",
    ],
  },
  {
    id: "drought",
    icon: "🏜️",
    title: "Drought Preparedness",
    titleRw: "Kwitegura amapfa",
    severity: "medium",
    instructions: [
      "Store clean water in clean containers",
      "Reduce water usage - take shorter showers",
      "Use recycled water for gardening",
      "Report dry wells to local authorities",
      "Plan for water rationing",
      "Protect crops with drought-resistant methods",
    ],
    instructionsRw: [
      "Mubike amazi meza mu bikoresho bijyanye",
      "Mugabanye gukoresha amazi",
      "Mukoreshe amazi yakoreshejwe mu murima",
      "Mumenyeshe abayobozi amazi yumye",
      "Mutege amatwi gahunda yo kugabanya amazi",
      "Murengere ibihingwa mukoresha uburyo bwo kwirinda amapfa",
    ],
  },
  {
    id: "landslide",
    icon: "⛰️",
    title: "Landslide Safety",
    titleRw: "Umutekano mu isuri",
    severity: "high",
    instructions: [
      "Be alert to rumbling sounds or moving ground",
      "Move away from the path of the landslide",
      "Head to the nearest high ground",
      "Watch for broken roads, trees, or utility poles",
      "Report landslides to authorities immediately",
      "Do not enter damaged buildings",
    ],
    instructionsRw: [
      "Mwitege amatwi amajwi y'isuri cyangwa ubutaka",
      "Mwirinde inzira y'isuri",
      "Mujye ahari hejuru",
      "Mwirinde inzira zangiritse, ibiti, cyangwa inkingi",
      "Mumenyeshe abayobozi isuri ako kanya",
      "Ntimukinjire mu nyubako yangiritse",
    ],
  },
];

const EMERGENCY_KIT = [
  { en: "Drinking water (3L per person/day)", rw: "Amazi yo kunywa (3L ku muntu/ku munsi)" },
  { en: "Non-perishable food (3-day supply)", rw: "Ibiribwa bidahita byangirika (iminsi 3)" },
  { en: "First aid kit & medications", rw: "Ibikoresho by'ibanze n'imiti" },
  { en: "Flashlight with extra batteries", rw: "Itara n'amashati y'inyongera" },
  { en: "Battery-powered radio", rw: "Radiyo ikoresha amashati" },
  { en: "Important documents (waterproof)", rw: "Inyandiko z'ibanze (zitemba amazi)" },
  { en: "Whistle to signal for help", rw: "Urusaku rwo guhamagara" },
  { en: "Phone charger & power bank", rw: "Mushanyaji wa telefoni na power bank" },
  { en: "Blankets & warm clothing", rw: "Ibitambaro n'imyambaro ishyushye" },
  { en: "Face masks & hand sanitizer", rw: "Masike n'isabune y'igikoni" },
];

const SafetyGuide = () => {
  const { lang } = useLanguage();
  const isRw = lang === "KIN";
  const [activeTip, setActiveTip] = useState("flood");

  const current = SAFETY_TIPS.find((t) => t.id === activeTip);

  return (
    <div className="min-h-screen bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <Link to={ROUTES.DASHBOARD} className="flex items-center justify-center w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition-all">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">{t("Safety Guide", lang)}</h1>
            <p className="text-xs text-gray-500">{t("Safety Instructions", lang)}</p>
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid sm:grid-cols-5 gap-3 mb-6">
          {SAFETY_TIPS.map((tip) => (
            <button
              key={tip.id}
              onClick={() => setActiveTip(tip.id)}
              className={`rounded-2xl p-4 text-left transition-all border ${
                activeTip === tip.id
                  ? "bg-emerald-500/10 border-emerald-500/40"
                  : "bg-white/[0.03] border-white/[0.06] hover:border-white/20"
              }`}
            >
              <span className="text-2xl block mb-1">{tip.icon}</span>
              <p className="text-xs font-semibold text-white">{isRw ? tip.titleRw : tip.title}</p>
              <span className={`text-[10px] font-medium mt-1 inline-block px-1.5 py-0.5 rounded ${
                tip.severity === "high" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
              }`}>
                {tip.severity === "high" ? t("High", lang) : t("Medium", lang)}
              </span>
            </button>
          ))}
        </div>

        {/* Active Tips Details */}
        {current && (
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5 mb-6">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-3xl">{current.icon}</span>
              <div>
                <h2 className="text-base font-bold text-white">{isRw ? current.titleRw : current.title}</h2>
                <p className="text-xs text-gray-500">{isRw ? "Kurikiza amabwiriza akurikira" : "Follow these safety instructions"}</p>
              </div>
            </div>
            <div className="space-y-2">
              {(isRw ? current.instructionsRw : current.instructions).map((inst, i) => (
                <div key={i} className="flex items-start space-x-3 p-2.5 rounded-xl bg-white/5">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-xs text-gray-300">{inst}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Emergency Kit */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-5">
          <h2 className="text-base font-bold text-white mb-4">{t("Emergency Kit", lang)}</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {EMERGENCY_KIT.map((item, i) => (
              <div key={i} className="flex items-center space-x-3 p-2.5 rounded-xl bg-white/5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                  ✓
                </span>
                <p className="text-xs text-gray-300">{isRw ? item.rw : item.en}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyGuide;
