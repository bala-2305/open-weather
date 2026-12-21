import { ArrowRight, CloudRain, Droplets, Gauge, Sun, Wind } from 'lucide-react';
import type { CityBundle, ModuleId, TempUnit } from '../types';
import {
  MODULES,
  formatDayLabel,
  formatTemp,
  getAqiCategory,
  getWeatherDescription,
  getWindCompass,
} from '../utils/weather';
import { buildFloodRiskForecast } from '../utils/models';
import { WeatherIcon } from '../components/WeatherIcon';
import { SourceBadge } from '../components/ui';

interface OverviewViewProps {
  bundle: CityBundle;
  unit: TempUnit;
  onNavigate: (id: ModuleId) => void;
}

export function OverviewView({ bundle, unit, onNavigate }: OverviewViewProps) {
  const { city, weather, airQuality } = bundle;
  const curr = weather.current;
  const daily = weather.daily;

  const flood = buildFloodRiskForecast(bundle);
  const aqiVal = airQuality?.current.us_aqi ?? null;
  const aqiCat = aqiVal !== null ? getAqiCategory(aqiVal) : null;
  const peakFlood = flood.reduce((max, d) => (d.riskScore > max.riskScore ? d : max), flood[0]);

  const headlineMap: Record<Exclude<ModuleId, 'overview'>, { value: string; note: string }> = {
    temperature: {
      value: `${formatTemp(daily.temperature_2m_max[0], unit)} / ${formatTemp(daily.temperature_2m_min[0], unit)}`,
      note: 'Today high / low',
    },
    rainfall: {
      value: `${(daily.precipitation_sum[0] ?? 0).toFixed(1)} mm`,
      note: `${daily.precipitation_probability_max[0] ?? 0}% max chance today`,
    },
    'air-quality': {
      value: aqiVal !== null ? `AQI ${Math.round(aqiVal)}` : 'Unavailable',
      note: aqiCat?.label ?? 'No station reading',
    },
    'urban-flood': {
      value: `${peakFlood?.riskScore ?? 0}/100`,
      note: `${peakFlood?.riskLevel ?? 'Low'} peak risk (${peakFlood?.day ?? 'Today'})`,
    },
    'air-pollution': {
      value:
        airQuality?.current.pm2_5 !== null && airQuality?.current.pm2_5 !== undefined
          ? `${airQuality.current.pm2_5.toFixed(1)} µg/m³`
          : 'Unavailable',
      note: 'Current PM2.5 level',
    },
  };

  return (
    <div className="space-y-6">
      {/* Hero Weather Banner */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-44 w-44 rounded-full bg-indigo-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <SourceBadge label="Live · Open-Meteo" />
              <span className="text-xs text-slate-400">
                {city.latitude.toFixed(2)}°N, {city.longitude.toFixed(2)}°E · {city.timezone}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900/70 ring-1 ring-slate-700/60">
                <WeatherIcon code={curr.weather_code} isDay={curr.is_day} className="h-10 w-10" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {city.name}
                  <span className="ml-2 text-lg font-normal text-slate-400">
                    {city.admin1 || city.country}
                  </span>
                </h1>
                <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                  <span>{getWeatherDescription(curr.weather_code)}</span>
                  <span className="text-slate-600">•</span>
                  <span>Feels like {formatTemp(curr.apparent_temperature, unit, 1)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-6">
            <div className="text-5xl font-bold tracking-tighter text-white sm:text-6xl">
              {formatTemp(curr.temperature_2m, unit)}
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2 text-slate-300">
                <Droplets className="h-4 w-4 text-sky-400" />
                <div>
                  <div className="text-slate-500">Humidity</div>
                  <div className="font-semibold text-slate-100">{curr.relative_humidity_2m}%</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Wind className="h-4 w-4 text-cyan-300" />
                <div>
                  <div className="text-slate-500">Wind</div>
                  <div className="font-semibold text-slate-100">
                    {Math.round(curr.wind_speed_10m)} km/h {getWindCompass(curr.wind_direction_10m)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CloudRain className="h-4 w-4 text-indigo-300" />
                <div>
                  <div className="text-slate-500">Rain now</div>
                  <div className="font-semibold text-slate-100">{curr.precipitation.toFixed(1)} mm</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Gauge className="h-4 w-4 text-slate-400" />
                <div>
                  <div className="text-slate-500">Pressure</div>
                  <div className="font-semibold text-slate-100">{Math.round(curr.surface_pressure)} hPa</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Sun className="h-4 w-4 text-amber-300" />
                <div>
                  <div className="text-slate-500">UV Max</div>
                  <div className="font-semibold text-slate-100">
                    {(daily.uv_index_max[0] ?? 0).toFixed(1)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Wind className="h-4 w-4 text-emerald-400" />
                <div>
                  <div className="text-slate-500">US AQI</div>
                  <div className={`font-semibold ${aqiCat?.color ?? 'text-slate-300'}`}>
                    {aqiVal !== null ? `${Math.round(aqiVal)} · ${aqiCat?.label}` : 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 7-day strip */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {daily.time.map((date, i) => (
            <div
              key={date}
              className="flex flex-col items-center rounded-2xl border border-slate-800/70 bg-slate-950/45 px-2.5 py-3 text-center"
            >
              <span className="text-xs font-medium text-slate-400">
                {i === 0 ? 'Today' : formatDayLabel(date)}
              </span>
              <div className="my-2">
                <WeatherIcon code={daily.weather_code[i]} className="h-6 w-6" />
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <span className="font-semibold text-slate-100">
                  {formatTemp(daily.temperature_2m_max[i], unit)}
                </span>
                <span className="text-slate-500">
                  {formatTemp(daily.temperature_2m_min[i], unit)}
                </span>
              </div>
              <span className="mt-1 text-[10px] text-sky-400">
                {daily.precipitation_probability_max[i] ?? 0}% rain
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Live API Modules Grid */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">Open-Meteo Live Forecast Modules</h2>
          <p className="text-xs text-slate-400">
            Every view below is powered directly by live Open-Meteo Weather, Air Quality, and Flood APIs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {MODULES.filter((m) => m.id !== 'overview').map((mod) => {
            const headline = headlineMap[mod.id as Exclude<ModuleId, 'overview'>];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="glass-card group flex flex-col justify-between rounded-2xl p-4 text-left transition-all hover:-translate-y-0.5 hover:border-sky-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      ● {mod.apiLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-slate-100 group-hover:text-sky-200">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{mod.subtitle}</p>
                </div>

                <div className="mt-4 flex items-end justify-between border-t border-slate-800/70 pt-3">
                  <div>
                    <div className="text-lg font-semibold text-white">{headline.value}</div>
                    <div className="text-[11px] text-slate-400">{headline.note}</div>
                  </div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-800/70 text-slate-300 transition-colors group-hover:bg-sky-500/20 group-hover:text-sky-300">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
