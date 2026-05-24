import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { useBackendStatus } from "../hooks/useBackendStatus";

const ConnectionBanner = () => {
  const { online, slow, type, downlink } = useNetworkStatus();
  const backendReachable = useBackendStatus();

  if (!online) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[100] bg-red-500 text-white text-center text-xs font-medium py-1.5 px-4">
        <span className="inline-flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636a9 9 0 010 12.728m-2.829-2.829a5 5 0 000-7.07m-4.243 4.243a1 1 0 010-1.414" />
          </svg>
          You are offline — showing cached data
        </span>
      </div>
    );
  }

  if (slow) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[100] bg-amber-500 text-white text-center text-xs font-medium py-1.5 px-4">
        <span className="inline-flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Slow connection detected ({type}, {downlink?.toFixed(1)} Mb/s) — using cached data where available
        </span>
      </div>
    );
  }

  if (backendReachable === false) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[100] bg-sky-600 text-white text-center text-xs font-medium py-1.5 px-4">
        <span className="inline-flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          Connected — backend server unreachable, using offline/mock data
        </span>
      </div>
    );
  }

  if (backendReachable === true) {
    return (
      <div className="fixed top-0 left-0 right-0 z-[100] bg-emerald-600 text-white text-center text-xs font-medium py-1.5 px-4">
        <span className="inline-flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Connected — live data active
        </span>
      </div>
    );
  }

  return null;
};

export default ConnectionBanner;
