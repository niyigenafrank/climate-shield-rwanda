const icons = {
  thermometer: (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  ),
  cloud: (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a2 2 0 0 1-2-2V7.75a2.75 2.75 0 0 1 2.75-2.74A7.016 7.016 0 0 1 19 9.25a3 3 0 0 1 1.5 5.25V17a2 2 0 0 1-2 2Z" />
    </svg>
  ),
  alertTriangle: (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  microchip: (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 12h.01" />
      <path d="M6 12h.01" />
      <path d="M12 18h.01" />
      <path d="M12 6h.01" />
      <path d="M16.25 7.75l.01-.01" />
      <path d="M9.25 7.25l-.01.01" />
      <path d="M16.25 16.25l.01-.01" />
      <path d="M9.25 16.75l-.01.01" />
      <rect x="8" y="8" width="8" height="8" rx="1.5" />
    </svg>
  ),
  thermometerFill: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  ),
  cloudFill: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a2 2 0 0 1-2-2V7.75a2.75 2.75 0 0 1 2.75-2.74A7.016 7.016 0 0 1 19 9.25a3 3 0 0 1 1.5 5.25V17a2 2 0 0 1-2 2Z" />
    </svg>
  ),
  alertTriangleFill: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  microchipFill: (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 12h.01" />
      <path d="M6 12h.01" />
      <path d="M12 18h.01" />
      <path d="M12 6h.01" />
      <path d="M16.25 7.75l.01-.01" />
      <path d="M9.25 7.25l-.01.01" />
      <path d="M16.25 16.25l.01-.01" />
      <path d="M9.25 16.75l-.01.01" />
      <rect x="8" y="8" width="8" height="8" rx="1.5" />
    </svg>
  ),
};

export const getBadgeIcon = (iconName) => icons[iconName] || null;
