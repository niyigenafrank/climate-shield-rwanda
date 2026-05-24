import { useEffect, useRef } from "react";

const tileLayers = {
  standard: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  satellite: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  terrain: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
};

const attribution = {
  standard: "&copy; OpenStreetMap contributors",
  satellite: "&copy; Esri, NASA, NGA, USGS",
  terrain: "&copy; OpenTopoMap contributors",
};

const SatelliteMap = ({ center = [-1.94, 29.87], zoom = 8, layer = "standard", markers = [] }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const layerControl = useRef(null);

  useEffect(() => {
    let mounted = true;

    const initMap = async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");

      if (!mounted || mapInstance.current) return;

      const currentLayer = L.tileLayer(tileLayers[layer] || tileLayers.standard, {
        attribution: attribution[layer] || attribution.standard,
      });

      mapInstance.current = L.map(mapRef.current, {
        center,
        zoom,
        layers: [currentLayer],
        zoomControl: false,
      });

      L.control.zoom({ position: "bottomright" }).addTo(mapInstance.current);

      layerControl.current = currentLayer;
    };

    initMap();

    return () => {
      mounted = false;
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (mapInstance.current) {
      mapInstance.current.setView(center, zoom);
    }
  }, [center, zoom]);

  useEffect(() => {
    if (!mapInstance.current) return;
    const swapLayer = async () => {
      const L = await import("leaflet");
      if (layerControl.current) {
        mapInstance.current.removeLayer(layerControl.current);
      }
      const newLayer = L.tileLayer(tileLayers[layer] || tileLayers.standard, {
        attribution: attribution[layer] || attribution.standard,
      });
      newLayer.addTo(mapInstance.current);
      layerControl.current = newLayer;
    };
    swapLayer();
  }, [layer]);

  useEffect(() => {
    if (!mapInstance.current || !markers.length) return;
    const initMarkers = async () => {
      const L = await import("leaflet");
      markers.forEach((m) => {
        L.marker(m.position)
          .addTo(mapInstance.current)
          .bindPopup(m.popup || "");
      });
    };
    initMarkers();
  }, [markers]);

  return <div ref={mapRef} className="w-full h-full rounded-lg" />;
};

export default SatelliteMap;
