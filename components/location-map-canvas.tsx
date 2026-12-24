"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";

const ZOOM = 9;

type LocationMapCanvasProps = {
  latitude: number;
  longitude: number;
};

/** A still picture of the area. The precise point is a link in the details. */
export function LocationMapCanvas({ latitude, longitude }: LocationMapCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return undefined;
    }

    const map = L.map(container, {
      attributionControl: false,
      boxZoom: false,
      doubleClickZoom: false,
      dragging: false,
      fadeAnimation: false,
      keyboard: false,
      scrollWheelZoom: false,
      touchZoom: false,
      zoomControl: false,
    }).setView([latitude, longitude], ZOOM);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      detectRetina: true,
    }).addTo(map);

    L.marker([latitude, longitude], {
      icon: L.divIcon({ className: "map-pin", iconSize: [22, 22] }),
      interactive: false,
      keyboard: false,
    }).addTo(map);

    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
      map.setView([latitude, longitude], ZOOM, { animate: false });
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      map.remove();
    };
  }, [latitude, longitude]);

  return <div ref={containerRef} className="map-canvas" aria-hidden="true" />;
}
