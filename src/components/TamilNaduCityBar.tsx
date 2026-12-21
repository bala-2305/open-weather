import { useState } from 'react';
import { MapPin, Mountain } from 'lucide-react';
import { TAMIL_NADU_CITIES } from '../api/openMeteo';
import type { CityLocation } from '../types';

type RegionFilter = 'All' | NonNullable<CityLocation['region']>;

const REGIONS: { key: RegionFilter; label: string }[] = [
  { key: 'All', label: 'All TN (20)' },
  { key: 'North', label: 'North' },
  { key: 'West', label: 'Kongu / West' },
  { key: 'Central', label: 'Central & Delta' },
  { key: 'South', label: 'South' },
  { key: 'Hills', label: 'Hill Stations' },
];

interface TamilNaduCityBarProps {
  selectedCity: CityLocation;
  onSelectCity: (city: CityLocation) => void;
}

export function TamilNaduCityBar({ selectedCity, onSelectCity }: TamilNaduCityBarProps) {
  const [region, setRegion] = useState<RegionFilter>('All');

  const cities =
    region === 'All'
      ? TAMIL_NADU_CITIES
      : TAMIL_NADU_CITIES.filter((c) => c.region === region);

  return (
    <div className="border-b border-slate-800/70 bg-slate-950/45 px-4 py-2.5 lg:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-amber-300/90">
            <MapPin className="h-3 w-3" />
            Tamil Nadu
          </span>
          {REGIONS.map((r) => {
            const active = region === r.key;
            return (
              <button
                key={r.key}
                type="button"
                onClick={() => setRegion(r.key)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-500/35'
                    : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {cities.map((city) => {
            const isSelected = selectedCity.id === city.id || selectedCity.name === city.name;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-sky-400/50 bg-sky-500/20 text-white shadow-sm shadow-sky-500/15'
                    : 'border-slate-800/90 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                {city.region === 'Hills' && (
                  <Mountain className="h-3 w-3 text-emerald-400" />
                )}
                <span>{city.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
