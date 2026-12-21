import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { PRESET_CITIES, fetchCityBundle } from './api/openMeteo';
import type { CityBundle, CityLocation, ModuleId, TempUnit } from './types';
import { MODULES } from './utils/weather';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { TamilNaduCityBar } from './components/TamilNaduCityBar';
import { SourceBadge } from './components/ui';
import { OverviewView } from './views/OverviewView';
import {
  AirPollutionTrendsView,
  AirQualityView,
  RainfallView,
  TemperatureView,
  UrbanFloodView,
} from './views/WeatherModules';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<CityLocation>(PRESET_CITIES[0]);
  const [activeModule, setActiveModule] = useState<ModuleId>('overview');
  const [unit, setUnit] = useState<TempUnit>('C');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [bundle, setBundle] = useState<CityBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);

  const loadCity = useCallback(async (city: CityLocation) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCityBundle(city);
      setBundle(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load Open-Meteo data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCity(selectedCity);
  }, [selectedCity, loadCity]);

  const handleUseGeolocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const city: CityLocation = {
          id: `geo-${pos.coords.latitude.toFixed(2)}-${pos.coords.longitude.toFixed(2)}`,
          name: 'Current Location',
          country: '',
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          timezone: 'auto',
        };
        setGeoLoading(false);
        setSelectedCity(city);
      },
      () => {
        setGeoLoading(false);
        setError('Unable to access location. Please search for a city instead.');
      },
      { timeout: 8000 },
    );
  };

  const activeMeta = MODULES.find((m) => m.id === activeModule) ?? MODULES[0];

  const renderView = () => {
    if (!bundle) return null;
    switch (activeModule) {
      case 'overview':
        return <OverviewView bundle={bundle} unit={unit} onNavigate={setActiveModule} />;
      case 'temperature':
        return <TemperatureView bundle={bundle} unit={unit} />;
      case 'rainfall':
        return <RainfallView bundle={bundle} />;
      case 'air-quality':
        return <AirQualityView bundle={bundle} />;
      case 'urban-flood':
        return <UrbanFloodView bundle={bundle} />;
      case 'air-pollution':
        return <AirPollutionTrendsView bundle={bundle} />;
    }
  };

  return (
    <div className="flex min-h-screen text-slate-100">
      <Sidebar
        active={activeModule}
        onSelect={setActiveModule}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          selectedCity={selectedCity}
          onSelectCity={setSelectedCity}
          unit={unit}
          onToggleUnit={setUnit}
          onRefresh={() => void loadCity(selectedCity)}
          loading={loading}
          onUseGeolocation={handleUseGeolocation}
          geoLoading={geoLoading}
          onToggleMenu={() => setMobileOpen(true)}
        />

        <TamilNaduCityBar selectedCity={selectedCity} onSelectCity={setSelectedCity} />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-6">
          {activeModule !== 'overview' && (
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <button
                  type="button"
                  onClick={() => setActiveModule('overview')}
                  className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-300"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back to Overview
                </button>
                <h1 className="text-2xl font-bold tracking-tight text-white">{activeMeta.title}</h1>
                <p className="mt-1 text-xs text-slate-400">
                  {activeMeta.subtitle} — <span className="text-slate-300">{selectedCity.name}</span>
                </p>
              </div>
              <SourceBadge label={`Live · ${activeMeta.apiLabel}`} />
            </div>
          )}

          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {loading && !bundle ? (
            <div className="flex h-80 flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="h-8 w-8 animate-spin text-sky-400" />
              <div className="text-sm">Fetching live Open-Meteo forecasts for {selectedCity.name}…</div>
            </div>
          ) : (
            <div className={loading ? 'opacity-65 transition-opacity' : 'transition-opacity'}>
              {renderView()}
            </div>
          )}
        </main>

        <footer className="border-t border-slate-800/70 px-4 py-3.5 text-center text-[11px] text-slate-500 lg:px-6">
          Powered directly by{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 underline decoration-slate-600 underline-offset-2 hover:text-sky-300"
          >
            Open-Meteo Weather, Air Quality &amp; Flood APIs
          </a>
          .
        </footer>
      </div>
    </div>
  );
}
