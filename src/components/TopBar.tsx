import { useEffect, useRef, useState } from 'react';
import { Loader2, MapPin, Navigation, RefreshCw, Search } from 'lucide-react';
import { PRESET_CITIES, searchCities } from '../api/openMeteo';
import type { CityLocation, TempUnit } from '../types';

interface TopBarProps {
  selectedCity: CityLocation;
  onSelectCity: (city: CityLocation) => void;
  unit: TempUnit;
  onToggleUnit: (unit: TempUnit) => void;
  onRefresh: () => void;
  loading: boolean;
  onUseGeolocation: () => void;
  geoLoading: boolean;
  onToggleMenu: () => void;
}

export function TopBar({
  selectedCity,
  onSelectCity,
  unit,
  onToggleUnit,
  onRefresh,
  loading,
  onUseGeolocation,
  geoLoading,
  onToggleMenu,
}: TopBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [searching, setSearching] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }
    const timer = window.setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchCities(query);
        setResults(list);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 280);
    return () => window.clearTimeout(timer);
  }, [query]);

  const choose = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setResults([]);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/75 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 lg:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 hover:bg-slate-800 lg:hidden"
            aria-label="Toggle navigation"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
          </button>

          {/* City search */}
          <div ref={containerRef} className="relative w-64 sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
              }}
              placeholder="Search Tamil Nadu or any city..."
              className="h-9 w-full rounded-xl border border-slate-800 bg-slate-900/80 pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
            {searching && (
              <Loader2 className="absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-sky-400" />
            )}

            {open && (
              <div className="absolute left-0 right-0 top-11 z-50 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/95 shadow-2xl backdrop-blur-xl">
                {query.trim().length >= 2 ? (
                  results.length > 0 ? (
                    <ul className="divide-y divide-slate-800/70">
                      {results.map((city) => (
                        <li key={city.id}>
                          <button
                            type="button"
                            onClick={() => choose(city)}
                            className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-sm hover:bg-slate-900"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                              <div className="truncate">
                                <span className="font-medium text-slate-100">{city.name}</span>
                                <span className="ml-1.5 text-xs text-slate-400">
                                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                                </span>
                              </div>
                            </div>
                            <span className="shrink-0 text-[11px] text-slate-500">
                              {city.latitude.toFixed(1)}, {city.longitude.toFixed(1)}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-400">
                      {searching ? 'Searching Open-Meteo geocoding…' : 'No matching cities found.'}
                    </div>
                  )
                ) : (
                  <div className="p-2.5">
                    <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Tamil Nadu cities
                    </div>
                    <div className="flex max-h-56 flex-wrap gap-1.5 overflow-y-auto">
                      {PRESET_CITIES.map((city) => (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() => choose(city)}
                          className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                            selectedCity.name === city.name
                              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                              : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          {city.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onUseGeolocation}
            disabled={geoLoading}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 text-xs font-medium text-slate-200 transition-colors hover:border-slate-700 hover:bg-slate-800 disabled:opacity-50"
            title="Use current location"
          >
            {geoLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
            ) : (
              <Navigation className="h-3.5 w-3.5 text-sky-400" />
            )}
            <span className="hidden sm:inline">My Location</span>
          </button>

          <div className="inline-flex h-9 items-center rounded-xl border border-slate-800 bg-slate-900/80 p-0.5 text-xs font-semibold">
            {(['C', 'F'] as TempUnit[]).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onToggleUnit(u)}
                className={`h-full rounded-[9px] px-2.5 transition-colors ${
                  unit === u ? 'bg-sky-500/25 text-sky-200' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                °{u}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-700 hover:bg-slate-800 disabled:opacity-50"
            title="Refresh forecast"
            aria-label="Refresh forecast"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin text-sky-400' : ''}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
