import React, { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, AlertCircle } from 'lucide-react';
import {
  agencyConfig,
  getDirectionsUrl,
  GOOGLE_MAPS_API_KEY,
} from '../config/agencyConfig';

const StudioMarker: React.FC<{
  position: { lat: number; lng: number };
}> = ({ position }) => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={`ASCELYN Studio — ${agencyConfig.location.fullAddress}`}
      >
        <Pin
          background="#7C3AED"
          borderColor="#008CFF"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#080B12]">
            <p className="font-display text-sm font-bold">ASCELYN Studio</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              {agencyConfig.location.fullAddress}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const ContactMap: React.FC = () => {
  const { lat, lng, zoom, heading, shortLabel, fullAddress } =
    agencyConfig.location;
  const center = { lat, lng };
  const directionsUrl = getDirectionsUrl();
  const hasApiKey = Boolean(GOOGLE_MAPS_API_KEY && GOOGLE_MAPS_API_KEY.trim().length > 0);

  return (
    <section
      aria-labelledby="studio-location-heading"
      className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 px-6 py-5 bg-[#F2F5F8]">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#7C3AED]">
            <MapPin className="h-3.5 w-3.5 text-[#008CFF]" aria-hidden="true" />
            <span>{shortLabel}</span>
          </div>
          <h2
            id="studio-location-heading"
            className="mt-1 font-display text-xl font-bold text-[#080B12]"
          >
            {heading}
          </h2>
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-ascelyn-gradient px-4 py-2.5 text-sm font-semibold text-white transition-all min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#7C3AED]"
        >
          <Navigation className="h-4 w-4" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>

      <div className="relative h-[280px] sm:h-[360px] md:h-[420px] w-full bg-[#0F1326]">
        {hasApiKey ? (
          <APIProvider apiKey={GOOGLE_MAPS_API_KEY} libraries={['marker']}>
            <GoogleMap
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              defaultCenter={center}
              defaultZoom={zoom}
              gestureHandling="cooperative"
              disableDefaultUI={false}
              className="h-full w-full"
            >
              <StudioMarker position={center} />
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white bg-arch-grid-dark">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-[#A78BFA] border border-[#008CFF]/35">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="font-display text-lg font-semibold">
              Google Maps Interactive Preview
            </p>
            <p className="mt-2 max-w-md text-sm text-slate-300 leading-relaxed">
              {fullAddress}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-ascelyn-gradient px-5 py-2.5 text-sm font-semibold text-white transition-all min-h-[44px]"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        )}
      </div>

      <div className="px-6 py-4 bg-white text-xs text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-100">
        <span className="font-medium">{fullAddress}</span>
        <span className="font-mono tabular-nums text-slate-400 shrink-0">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </div>
    </section>
  );
};
