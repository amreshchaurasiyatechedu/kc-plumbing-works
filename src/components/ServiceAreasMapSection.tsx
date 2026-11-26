import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/siteData';

interface ResolvedLocation {
  lat: number;
  lng: number;
  formattedAddress: string;
}

function BusinessLocationLayer() {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    if (!placesLib || !map) return;

    let cancelled = false;

    async function lookupLocation() {
      try {
        const { places } = await placesLib!.Place.searchByText({
          textQuery: BUSINESS_INFO.address,
          fields: ['displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
        });

        const first = places?.[0];
        if (!cancelled && first?.location) {
          const lat = first.location.lat();
          const lng = first.location.lng();
          setResolved({
            lat,
            lng,
            formattedAddress: first.formattedAddress || BUSINESS_INFO.address,
          });
          map?.panTo({ lat, lng });
          map?.setZoom(15);
        }
      } catch (err) {
        const message = String(err);
        if (
          message.includes('RESOURCE_EXHAUSTED') ||
          message.includes('OVER_QUERY_LIMIT')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    }

    lookupLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  if (!resolved) {
    return null;
  }

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: resolved.lat, lng: resolved.lng }}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={BUSINESS_INFO.name}
      >
        <Pin background="#0A1931" borderColor="#D4AF63" glyphColor="#E2C275" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#121418]">
            <p className="font-display font-bold text-sm text-[#0A1931]">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-xs text-[#424854] mt-1">
              {resolved.formattedAddress}
            </p>
            <p className="text-xs font-medium text-[#1D4ED8] mt-1.5">
              {t.serviceAreas.workingHours} · {BUSINESS_INFO.phoneDisplay}
            </p>
            <a
              href={BUSINESS_INFO.googleDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] underline mt-2"
            >
              {t.serviceAreas.getDirections}
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ServiceAreasMapSection() {
  const { t } = useLanguage();
  const [mapsApiKey, setMapsApiKey] = useState<string>(
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  );
  const [configChecked, setConfigChecked] = useState<boolean>(
    Boolean(import.meta.env.VITE_GOOGLE_MAPS_API_KEY)
  );

  useEffect(() => {
    if (mapsApiKey) return;
    let active = true;

    fetch('/api/maps-config')
      .then((res) => (res.ok ? res.json() : { apiKey: '' }))
      .then((data: { apiKey?: string }) => {
        if (active) {
          if (data?.apiKey) {
            setMapsApiKey(data.apiKey);
          }
          setConfigChecked(true);
        }
      })
      .catch(() => {
        if (active) setConfigChecked(true);
      });

    return () => {
      active = false;
    };
  }, [mapsApiKey]);

  return (
    <section
      id="service-areas"
      className="py-16 lg:py-24 bg-white dark:bg-[#0C0E13] border-b border-slate-200/90 dark:border-[#232936]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Service Areas Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#85611D] dark:text-[#E2C275] mb-3">
                {t.serviceAreas.kicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121418] dark:text-[#F4F6FA] text-balance">
                {t.serviceAreas.heading}
              </h2>
              <p className="mt-3 text-base text-[#424854] dark:text-[#C4CBD8] leading-relaxed">
                {t.serviceAreas.subtitle}
              </p>

              <div className="mt-7 space-y-4">
                {t.serviceAreas.areas.map((area) => (
                  <div
                    key={area.name}
                    className="p-4 rounded-xl bg-[#F9FAFC] dark:bg-[#141820] border border-slate-200/90 dark:border-[#252B38] hover:border-[#D4AF63]/60 dark:hover:border-[#D4AF63]/45 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#121418] dark:text-[#F4F6FA]">
                        {area.name}
                      </h3>
                      <span className="text-xs font-semibold text-[#85611D] dark:text-[#E2C275] whitespace-nowrap">
                        {area.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-[#424854] dark:text-[#C4CBD8]">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-slate-200/90 dark:border-[#232936] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-[#1D222B] dark:text-[#E2E8F0]">
                <Clock className="w-4 h-4 text-[#85611D] dark:text-[#E2C275]" />
                <span className="font-semibold">{t.serviceAreas.workingHours}</span>
              </div>

              <a
                href={BUSINESS_INFO.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] shadow-sm rounded-lg transition-all whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" />
                <span>{t.serviceAreas.getDirections}</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Google Map Column */}
          <div className="lg:col-span-7 flex">
            <div className="w-full h-[380px] lg:h-full min-h-[380px] rounded-xl overflow-hidden border border-slate-200 dark:border-[#252B38] bg-[#EEF1F6] dark:bg-[#141820] relative shadow-sm">
              {mapsApiKey ? (
                <APIProvider
                  apiKey={mapsApiKey}
                  libraries={['places', 'marker']}
                  language="en"
                  region="IN"
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    defaultCenter={{ lat: 20.5937, lng: 78.9629 }}
                    defaultZoom={5}
                    gestureHandling="cooperative"
                    className="w-full h-full"
                    style={{ width: '100%', height: '100%' }}
                  >
                    <BusinessLocationLayer />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F4F6FA] dark:bg-[#141820]">
                  <div className="w-12 h-12 rounded-xl bg-[#0A1931] text-[#E2C275] flex items-center justify-center mb-4">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#121418] dark:text-[#F4F6FA]">
                    {BUSINESS_INFO.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#424854] dark:text-[#C4CBD8] max-w-sm">
                    {BUSINESS_INFO.address}
                  </p>
                  {configChecked && (
                    <a
                      href={BUSINESS_INFO.googleDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#1E3A8A] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#2563EB] rounded-lg transition-all"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>{t.serviceAreas.openMaps}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
