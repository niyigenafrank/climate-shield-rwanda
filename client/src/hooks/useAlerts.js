import { useState, useEffect, useCallback } from "react";
import { getAlerts, dismissAlert } from "../services/alertApi";
import { getCache, setCache } from "../utils/offlineStorage";

const MOCK_ALERTS = [
  { _id: 1, severity: "critical", title: "Gutema kw'Amashyamba", description: "Deforestation detected in Nyamagabe District" },
  { _id: 2, severity: "high", title: "Inundation / Imvura Nyinshi", description: "Flooding in Rusizi districts" },
  { _id: 3, severity: "medium", title: "Ubushyuhe Bwinshi", description: "Heatwave above normal thresholds" },
];

export const useAlerts = (params) => {
  const [alerts, setAlerts] = useState(() => getCache("alerts") || MOCK_ALERTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [offline, setOffline] = useState(false);

  const fetchAlerts = useCallback(async () => {
    setLoading(true);
    setError(null);
    setOffline(false);
    try {
      const data = await getAlerts(params);
      const list = data.alerts || data;
      setAlerts(list);
      setCache("alerts", list, 10);
    } catch {
      const cached = getCache("alerts");
      if (cached && cached.length) {
        setOffline(true);
      } else {
        setAlerts(MOCK_ALERTS);
        setOffline(true);
      }
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchAlerts();
  }, [fetchAlerts]);

  const dismiss = async (id, token) => {
    try {
      await dismissAlert(id, token);
      setAlerts((prev) => prev.filter((a) => a._id !== id));
    } catch {
      setAlerts((prev) => prev.filter((a) => a._id !== id));
    }
  };

  return { alerts, loading, error, offline, refetch: fetchAlerts, dismiss };
};
