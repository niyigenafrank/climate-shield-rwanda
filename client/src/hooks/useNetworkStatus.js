import { useState, useEffect, useCallback } from "react";

const getConnection = () => {
  if (typeof navigator === "undefined") return null;
  return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
};

export const useNetworkStatus = () => {
  const [status, setStatus] = useState(() => {
    const conn = getConnection();
    return {
      online: navigator.onLine !== false,
      slow: conn ? conn.effectiveType === "slow-2g" || conn.effectiveType === "2g" : false,
      type: conn ? conn.effectiveType : "unknown",
      downlink: conn ? conn.downlink : null,
    };
  });

  const updateStatus = useCallback(() => {
    const conn = getConnection();
    setStatus({
      online: navigator.onLine !== false,
      slow: conn ? conn.effectiveType === "slow-2g" || conn.effectiveType === "2g" : false,
      type: conn ? conn.effectiveType : "unknown",
      downlink: conn ? conn.downlink : null,
    });
  }, []);

  useEffect(() => {
    window.addEventListener("online", updateStatus);
    window.addEventListener("offline", updateStatus);
    const conn = getConnection();
    if (conn) {
      conn.addEventListener("change", updateStatus);
    }
    return () => {
      window.removeEventListener("online", updateStatus);
      window.removeEventListener("offline", updateStatus);
      if (conn) {
        conn.removeEventListener("change", updateStatus);
      }
    };
  }, [updateStatus]);

  return status;
};
