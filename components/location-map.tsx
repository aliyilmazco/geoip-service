"use client";

import dynamic from "next/dynamic";

const LocationMapCanvas = dynamic(
  () => import("./location-map-canvas").then((module) => module.LocationMapCanvas),
  { ssr: false }
);

/** Repaints the map tiles in the page's two colors: ink for dark, paper for light. */
function DuotoneFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" className="duotone-defs">
      <filter id="duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR type="linear" slope="1.5" intercept="-0.4" />
          <feFuncG type="linear" slope="1.5" intercept="-0.4" />
          <feFuncB type="linear" slope="1.5" intercept="-0.4" />
        </feComponentTransfer>
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0 0.949" />
          <feFuncG type="table" tableValues="0 0.918" />
          <feFuncB type="table" tableValues="0.949 0.831" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

export function LocationMap({
  point,
  pending,
}: {
  point: { latitude: number; longitude: number; caption: string } | null;
  pending: boolean;
}) {
  return (
    <figure className="map" data-empty={!point}>
      {point ? (
        <>
          <DuotoneFilter />
          <LocationMapCanvas latitude={point.latitude} longitude={point.longitude} />
          <figcaption>
            <span>{point.caption}</span>
            <a href="https://www.openstreetmap.org/copyright">&copy; OpenStreetMap</a>
          </figcaption>
        </>
      ) : (
        <figcaption>{pending ? "Finding the location…" : "No location to show"}</figcaption>
      )}
    </figure>
  );
}
