import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { ROUTES } from "../utils/constants";
import { t } from "../data/translations";
import ProfileModal from "../components/ProfileModal";

const navTabs = ["Home", "Weather", "Alerts", "Learn"];

const tips = [
  {
    key: "Save Water",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
      </svg>
    ),
    bg: "bg-blue-500/10",
    color: "text-blue-400",
  },
  {
    key: "Plant Trees",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bg: "bg-emerald-500/10",
    color: "text-emerald-400",
  },
  {
    key: "Reduce Waste",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
      </svg>
    ),
    bg: "bg-amber-500/10",
    color: "text-amber-400",
  },
  {
    key: "Use Solar Energy",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    bg: "bg-orange-500/10",
    color: "text-orange-400",
  },
];

const facts = [
  {
    value: "900–1,600mm",
    labelKey: "Annual rainfall in Rwanda",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
    bg: "bg-blue-500/10",
    color: "text-blue-400",
  },
  {
    value: "18–26°C",
    labelKey: "Average temperature",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    bg: "bg-amber-500/10",
    color: "text-amber-400",
  },
  {
    value: "28%",
    labelKey: "Rwanda's forest coverage",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bg: "bg-emerald-500/10",
    color: "text-emerald-400",
  },
  {
    value: "~1,000–4,507m",
    labelKey: "Rwanda's elevation range",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
      </svg>
    ),
    bg: "bg-indigo-500/10",
    color: "text-indigo-400",
  },
  {
    value: "6",
    labelKey: "Rwanda's seasons",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    bg: "bg-purple-500/10",
    color: "text-purple-400",
  },
  {
    value: "~26,000 km²",
    labelKey: "Satellite coverage range",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    bg: "bg-orange-500/10",
    color: "text-orange-400",
  },
];

const tutorials = [
  {
    condition: "Flood",
    severity: { key: "Critical", color: "bg-red-500" },
    videoUrl: "https://www.youtube.com/embed/rV1iqRD9EKY",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
    bg: "bg-blue-500/10",
    color: "text-blue-400",
    border: "border-blue-500/30",
    tips: [
      { en: "Move to higher ground immediately", rw: "Himukira ahantu heza ako kanya" },
      { en: "Avoid walking or driving through floodwaters", rw: "Wirinde kunyura mu mazi y'umwuzure" },
      { en: "Disconnect electrical appliances", rw: "Hagarika ibikoresho bikoresha amashanyarazi" },
    ],
  },
  {
    condition: "Thunderstorm",
    severity: { key: "High", color: "bg-orange-500" },
    videoUrl: "https://www.youtube.com/embed/PISG7ihisG8",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636m10.114 6.364a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    bg: "bg-purple-500/10",
    color: "text-purple-400",
    border: "border-purple-500/30",
    tips: [
      { en: "Stay indoors and away from windows", rw: "Hama mu nzu kandi utegere kure y'amadirishya" },
      { en: "Avoid using electronic devices", rw: "Wirinde gukoresha ibikoresho by'amashanyarazi" },
      { en: "Do not shelter under trees", rw: "Wirinde guhisha munsi y'ibiti" },
    ],
  },
  {
    condition: "Lightning",
    severity: { key: "High", color: "bg-orange-500" },
    videoUrl: "https://www.youtube.com/embed/twkeQenF6Aw",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    bg: "bg-yellow-500/10",
    color: "text-yellow-400",
    border: "border-yellow-500/30",
    tips: [
      { en: "Avoid open fields and hilltops", rw: "Wirinde ahantu h'urugo n'imirwa" },
      { en: "Stay away from water and metal objects", rw: "Wirinde amazi n'ibikoresho by'ibyuma" },
      { en: "Crouch low if caught outside in an open area", rw: "Unama hasi niba utabonye aho kwihisha" },
    ],
  },
  {
    condition: "Drought",
    severity: { key: "Medium", color: "bg-amber-500" },
    videoUrl: "https://www.youtube.com/embed/sn_V95pU0BM",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bg: "bg-amber-500/10",
    color: "text-amber-400",
    border: "border-amber-500/30",
    tips: [
      { en: "Conserve water by reusing where possible", rw: "Ubike amazi ukoresha inshuro nyinshi" },
      { en: "Store drinking water in clean containers", rw: "Bika amazi yo kunywa mu bikoresho byiza" },
      { en: "Follow local water usage restrictions", rw: "Kurikiza amabwiriza y'akoreshwa y'amazi" },
    ],
  },
  {
    condition: "Landslide",
    severity: { key: "Critical", color: "bg-red-500" },
    videoUrl: "https://www.youtube.com/embed/IDvEqNPpcKA",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
      </svg>
    ),
    bg: "bg-stone-500/10",
    color: "text-stone-400",
    border: "border-stone-500/30",
    tips: [
      { en: "Evacuate the area and move to safe ground", rw: "Sohoka ahantu h'akaga ujye ahatari akaga" },
      { en: "Watch for tilted trees or cracking ground", rw: "Ita ku biti byunamye cyangwa ubutaka bwacitsemo imigaga" },
      { en: "Avoid river valleys after heavy rain", rw: "Wirinde ibibaya nyuma y'imvura nyinshi" },
    ],
  },
  {
    condition: "Wildfire",
    severity: { key: "Critical", color: "bg-red-500" },
    videoUrl: "https://www.youtube.com/embed/pfbEcMeYFFA",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      </svg>
    ),
    bg: "bg-red-500/10",
    color: "text-red-400",
    border: "border-red-500/30",
    tips: [
      { en: "Call emergency services immediately", rw: "Hamagara serivisi z'ihutabwa ako kanya" },
      { en: "Cover nose and mouth with a damp cloth", rw: "Ufunike izuru n'akanwa umwenda utose" },
      { en: "Follow evacuation routes and stay low", rw: "Kurikiza inzira z'ihutabwa kandi uname hasi" },
    ],
  },
];

const filterTags = ["All", "Climate Science", "Weather & Atmosphere", "Environment & Conservation"];

const resources = [
  {
    titleEn: "IPCC Climate Change Report 2026",
    titleRw: "Raporo z'Ikirere za IPCC 2026",
    descEn: "Comprehensive assessment of climate science, impacts, and mitigation pathways from the Intergovernmental Panel on Climate Change.",
    descRw: "Isesengura ryuzuye rya siyanse y'ikirere, ingaruka, n'uburyo bwo kugabanya ingaruka z'ihinduka ry'ikirere.",
    url: "https://www.ipcc.ch",
    tag: "Climate Science",
    badge: { label: "Ikirere", bg: "bg-orange-500" },
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
      </svg>
    ),
  },
  {
    titleEn: "WMO Weather & Climate Services",
    titleRw: "Serivisi z'Ibihe n'Ikirere za WMO",
    descEn: "World Meteorological Organization resources on weather forecasting, climate monitoring, and early warning systems.",
    descRw: "Ibikoresho by'Ishyirahamwe Mpuzamahanga ry'Ibihe (WMO) ku bijyanye no guhanura ibihe, gukurikirana ikirere, n'uburyo bwo kuraburira hakiri kare.",
    url: "https://www.wmo.int",
    tag: "Weather & Atmosphere",
    badge: { label: "Isi", bg: "bg-cyan-500" },
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    border: "border-cyan-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
  },
  {
    titleEn: "UNEP Environmental Education",
    titleRw: "Uburezi ku Bidukikije bwa UNEP",
    descEn: "United Nations Environment Programme educational materials on biodiversity, pollution, and sustainable development.",
    descRw: "Ibikoresho by'umuryango w'abibumbye (UNEP) ku bijyanye n'ubuzima bw'ibidukikije, imyanda, n'iterambere rirambye.",
    url: "https://www.unep.org",
    tag: "Environment & Conservation",
    badge: { label: "Ubushakashatsi", bg: "bg-emerald-500" },
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    titleEn: "Rwanda Green Fund (FONERWA)",
    titleRw: "Ikigega cy'u Rwanda gishinzwe Ibidukikije (FONERWA)",
    descEn: "Rwanda's national environment and climate change fund — financing green projects across the country.",
    descRw: "Ikigega cy'igihugu gishinzwe ibidukikije n'ihinduka ry'ikirere — gitera inkunga imishinga y'ibidukikije mu Rwanda.",
    url: "https://www.fonerwa.org",
    tag: "Environment & Conservation",
    badge: { label: "Rwanda", bg: "bg-emerald-500" },
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
    border: "border-emerald-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    titleEn: "NASA Climate Kids",
    titleRw: "Ikirere ku Bana — NASA",
    descEn: "Fun educational content on climate and weather for young learners from NASA's climate science team.",
    descRw: "Ibiganiro byigisha ku ikirere n'ibihe by'abato biturutse kuri NASA.",
    url: "https://climatekids.nasa.gov",
    tag: "Climate Science",
    badge: { label: "Ikirere", bg: "bg-orange-500" },
    iconBg: "bg-orange-500/10",
    iconColor: "text-orange-400",
    border: "border-orange-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
  },
  {
    titleEn: "Meteo Rwanda Learning Portal",
    titleRw: "Urubuga rw'Inyigisho rwa Meteo Rwanda",
    descEn: "Educational resources and tutorials from the Rwanda Meteorology Agency on weather and climate science.",
    descRw: "Ibikoresho byigisha n'amahsabuni biturutse kuri Meteo Rwanda ku bijyanye n'ibihe n'ubumenyi bw'ikirere.",
    url: "https://www.meteorwanda.gov.rw",
    tag: "Weather & Atmosphere",
    badge: { label: "Isi", bg: "bg-cyan-500" },
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
    border: "border-cyan-500/30",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
];

const Learn = () => {
  const { lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Learn");
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeTutorial, setActiveTutorial] = useState(null);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const searchRef = useRef(null);
  const notifRef = useRef(null);

  const notifications = [
    { id: 1, title: { EN: "Heavy Rain Warning", KIN: "Iburira ry'Imvura Nyinshi" }, desc: { EN: "Expected in Northern Province, 80mm", KIN: "Hateganijwe mu Ntara y'Amajyaruguru, 80mm" }, time: "2m", severity: "bg-red-500", read: false },
    { id: 2, title: { EN: "Flood Alert", KIN: "Iburira ry'Umwuzure" }, desc: { EN: "Nyabugogo water level rising", KIN: "Amazi ya Nyabugogo arazamuka" }, time: "15m", severity: "bg-orange-500", read: false },
    { id: 3, title: { EN: "High Temperature", KIN: "Ubushyuhe Bukabije" }, desc: { EN: "Eastern Province reaching 32°C", KIN: "Intara y'Iburasirazuba igera kuri 32°C" }, time: "1h", severity: "bg-amber-500", read: true },
  ];

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSearch(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const searchResults = searchQuery.trim()
    ? [
        ...resources.filter(r => r.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) || r.titleRw.toLowerCase().includes(searchQuery.toLowerCase())).map(r => ({ type: "course", titleEn: r.titleEn, titleRw: r.titleRw })),
        ...tutorials.filter(t => t.condition.toLowerCase().includes(searchQuery.toLowerCase())).map(t => ({ type: "tutorial", titleEn: t.condition, titleRw: t.condition })),
      ].slice(0, 5)
    : [];

  const name = "Citizen";
  const province = "Kigali City";
  const isRw = lang === "KIN";

  const filteredResources = activeFilter === "All"
    ? resources
    : resources.filter((r) => r.tag === activeFilter);

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100">
      {/* Dark Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-2.5">
              <span className="relative flex items-center justify-center w-7 h-7">
                <span className="text-sm">🌍</span>
                <span className="absolute inset-0 rounded-full border border-emerald-400/40 animate-[spin_8s_linear_infinite]" style={{ clipPath: "inset(0 0 50% 0)" }} />
              </span>
              <span className="text-xs font-bold tracking-wider text-white">Climate Rwanda Shield</span>
            </div>

            <div className="flex-1 max-w-sm mx-4 hidden md:block" ref={searchRef}>
              <div className="relative">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setShowSearch(true); }}
                  onFocus={() => searchQuery.trim() && setShowSearch(true)}
                  className="w-full pl-10 pr-4 py-2 bg-white/[0.04] border border-white/[0.08] rounded-full text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                  placeholder={isRw ? "Shakisha inyigisho..." : "Search courses..."}
                />
                {showSearch && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-[#111827] rounded-xl border border-white/[0.08] shadow-lg overflow-hidden z-30">
                    {searchResults.map((r, idx) => (
                      <button key={idx} className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/[0.03] transition-colors" onClick={() => { setSearchQuery(""); setShowSearch(false); }}>
                        <span className={`w-6 h-6 rounded-md flex items-center justify-center text-xs ${r.type === "course" ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400"}`}>
                          {r.type === "course" ? "C" : "T"}
                        </span>
                        <span className="text-sm text-gray-300">{isRw ? r.titleRw : r.titleEn}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <div className="flex rounded-lg border border-white/10 overflow-hidden">
                <button onClick={() => setLang("EN")} className={`px-2.5 py-1 text-[11px] font-medium transition-all ${lang === "EN" ? "bg-emerald-500 text-white" : "text-gray-500 hover:text-white/70"}`}>EN</button>
                <button onClick={() => setLang("KIN")} className={`px-2.5 py-1 text-[11px] font-medium transition-all ${lang === "KIN" ? "bg-emerald-500 text-white" : "text-gray-500 hover:text-white/70"}`}>KIN</button>
              </div>

              <div className="relative" ref={notifRef}>
                <button onClick={() => setShowNotifications((v) => !v)} className="relative p-2 text-gray-500 hover:text-gray-300 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7c0-2.715-2.077-4.975-4.675-5.365a3.97 3.97 0 00-2.15-.885 3.968 3.968 0 00-2.15.885C6.077 4.075 4 6.335 4 9.05v.7a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
                  {notifications.some((n) => !n.read) && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#030712]" />}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-[#111827] rounded-xl border border-white/[0.08] shadow-lg overflow-hidden z-30">
                    <div className="px-4 py-2.5 border-b border-white/[0.06]">
                      <p className="text-xs font-bold text-gray-200">{isRw ? "Imenyesha" : "Notifications"}</p>
                    </div>
                    {notifications.map((n) => (
                      <div key={n.id} className={`px-4 py-3 border-b border-white/[0.06] last:border-0 hover:bg-white/[0.02] transition-colors ${n.read ? "opacity-50" : ""}`}>
                        <div className="flex items-start gap-3">
                          <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.severity}`} />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-gray-200">{isRw ? n.title.KIN : n.title.EN}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5">{isRw ? n.desc.KIN : n.desc.EN}</p>
                            <p className="text-[10px] text-gray-600 mt-0.5">{n.time} {isRw ? "nyuma" : "ago"}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button onClick={() => setShowProfile(true)} className="flex items-center space-x-2 p-1 hover:bg-white/5 rounded-lg transition-colors">
                <div className="w-7 h-7 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 text-[10px] font-semibold">{name.charAt(0)}</div>
                <span className="hidden sm:block text-[11px] text-gray-300">{name}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main */}
      <main className="pt-14">
        {/* Hero Banner */}
        <section className="relative overflow-hidden" style={{ background: "radial-gradient(ellipse at 30% 20%, #052e1e 0%, #030712 60%)" }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -right-32 -top-32 w-[500px] h-[500px] rounded-full bg-emerald-900/20 blur-[120px]" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-ping opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span className="text-[11px] font-medium text-emerald-400 tracking-wider">
                    {isRw ? "AMASHURI Y'IKIRERE" : "CLIMATE EDUCATION"}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {isRw ? "Uburezi ku Ibihe n'Ikirere" : "Climate & Weather Education"}
                </h1>
                <p className="text-sm text-gray-400 mt-2 max-w-xl">
                  {isRw ? "Iga ibijyanye n'ihinduka ry'ikirere, ibihe, n'uburyo bwo kurengera ibidukikije" : "Learn about climate change, weather patterns, and how to protect our environment"}
                </p>
              </div>
              <div className="flex rounded-lg border border-white/20 overflow-hidden shrink-0">
                <button onClick={() => setLang("KIN")} className={`px-3.5 py-1.5 text-xs font-medium transition-all ${isRw ? "bg-emerald-500 text-white" : "text-gray-400 hover:text-white"}`}>Kinyarwanda</button>
                <button onClick={() => setLang("EN")} className={`px-3.5 py-1.5 text-xs font-medium transition-all ${!isRw ? "bg-emerald-500 text-white" : "text-gray-400 hover:text-white"}`}>English</button>
              </div>
            </div>
          </div>
        </section>

        {/* Facts about Rwanda */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-white/[0.02] border border-white/[0.08] rounded-2xl p-5 sm:p-6">
            <h2 className="text-sm font-bold text-white mb-5">{isRw ? "Ibintu By'ingenzi kuri Rwanda n'Ikirere" : "Facts about Rwanda and the Climate"}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {facts.map((fact, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 flex items-center gap-4 hover:border-emerald-500/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  <div className={`w-11 h-11 rounded-full ${fact.bg} ${fact.color} flex items-center justify-center shrink-0`}>
                    {fact.icon}
                  </div>
                  <div>
                    <p className="text-base font-bold text-white leading-tight">{fact.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5 leading-snug">{t(fact.labelKey, lang)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Environmental Tips */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
          <h2 className="text-sm font-bold text-white mb-4">{isRw ? "Inama ku Bidukikije" : "Environmental Tips"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tips.map((tip) => (
              <div key={tip.key} className="bg-white/[0.02] border border-white/[0.08] rounded-xl p-5 hover:border-emerald-500/20 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${tip.bg} ${tip.color} flex items-center justify-center mb-3`}>
                  {tip.icon}
                </div>
                <h3 className="text-sm font-bold text-white">{t(tip.key, lang)}</h3>
                <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{t(tip.key + " description", lang) || t(tip.key, lang)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety Tutorials */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-8">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-white">{isRw ? "Inama z'Umutekano" : "Safety Tips"}</h2>
            <p className="text-xs text-gray-500 mt-0.5">{isRw ? "Uko wakwirinda ibiza by'ibihe bibi" : "How to stay safe during extreme weather"}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tutorials.map((tut, i) => (
              <div key={i} className={`bg-white/[0.02] border ${tut.border} rounded-xl p-4 hover:bg-white/[0.03] transition-all duration-200`}>
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl ${tut.bg} ${tut.color} flex items-center justify-center shrink-0`}>
                    {tut.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white">{t(tut.condition, lang)}</h3>
                      <span className={`text-[10px] font-semibold text-white px-1.5 py-0.5 rounded-full ${tut.severity.color}`}>
                        {t(tut.severity.key, lang)}
                      </span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-1.5 mb-3">
                  {tut.tips.map((tip, j) => (
                    <li key={j} className="text-xs text-gray-400 flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">•</span>
                      <span>{isRw ? tip.rw : tip.en}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setActiveTutorial(tut);
                    setTutorialStep(0);
                  }}
                  className={`w-full py-2 rounded-lg text-xs font-semibold border ${tut.border} ${tut.color} hover:bg-white/[0.03] transition-colors flex items-center justify-center gap-1.5`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                  </svg>
                  <span>{isRw ? "Sura Inyigisho" : "Watch Tutorial"}</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Filter and External Resources */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-12 space-y-4">
          <div>
            <h2 className="text-sm font-bold text-white">{isRw ? "Ibikoresho by'Inyigisho" : "Learning Resources & Hubs"}</h2>
            <p className="text-xs text-gray-500 mt-0.5">{isRw ? "Koresha inzira z'ibanze, imikorere, n'ibikoresho by'insanganyamatsiko" : "Access official channels, frameworks and external materials"}</p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {filterTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                  activeFilter === tag
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-white/[0.03] text-gray-400 hover:text-white border border-white/[0.08]"
                }`}
              >
                {t(tag, lang) || tag}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((res, i) => (
              <a
                key={i}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-white/[0.02] border border-white/[0.08] rounded-xl p-5 hover:border-emerald-500/20 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-lg ${res.iconBg} ${res.iconColor} flex items-center justify-center`}>
                      {res.icon}
                    </div>
                    <span className={`text-[10px] font-semibold text-white px-2 py-0.5 rounded-md ${res.badge.bg}`}>
                      {res.badge.label}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{isRw ? res.titleRw : res.titleEn}</h3>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed line-clamp-3">{isRw ? res.descRw : res.descEn}</p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400 mt-4 pt-3 border-t border-white/[0.06]">
                  <span>{isRw ? "Sura urubuga" : "Visit Hub"}</span>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6a.5.5 0 01.5-.5h5a.5.5 0 01.5.5v5a.5.5 0 01-1 0V7.707l-7.146 7.147a.5.5 0 01-.708-.708L17.293 7H14a.5.5 0 01-.5-.5z" />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>

        <div className="h-8" />
      </main>

      {/* Tutorial Video Modal */}
      {activeTutorial && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-[#111827] rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-white/[0.08] relative">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">{t(activeTutorial.condition, lang)} {isRw ? "Inyigisho y'Umutekano" : "Safety Guide"}</h3>
              <button
                onClick={() => setActiveTutorial(null)}
                className="p-1 rounded-lg text-gray-500 hover:bg-white/[0.05] hover:text-gray-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l18 18" />
                </svg>
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                className="w-full h-full"
                src={activeTutorial.videoUrl}
                title="Safety Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-5 bg-white/[0.02]">
              <p className="text-xs font-bold text-gray-200 mb-2">{isRw ? "Udukoryo tw'ingenzi tw'umutekano:" : "Critical Steps Recap:"}</p>
              <ul className="space-y-2">
                {activeTutorial.tips.map((tip, idx) => (
                  <li key={idx} className="text-xs text-gray-400 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="mt-0.5">{isRw ? tip.rw : tip.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {showProfile && (
        <ProfileModal isOpen={showProfile} onClose={() => setShowProfile(false)} />
      )}

      <style>{`
        @keyframes spin_8s_linear_infinite {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Learn;
