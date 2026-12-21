import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, CloudRain, Droplets, Thermometer, Waves, Wind } from 'lucide-react';
import type { CityBundle, TempUnit } from '../types';
import {
  convertTemp,
  findCurrentHourIndex,
  formatDayLabel,
  formatHourLabel,
  formatTemp,
  getAqiCategory,
} from '../utils/weather';
import { buildFloodRiskForecast } from '../utils/models';
import { MetricCard, MethodologyNote, chartTooltipStyle } from '../components/ui';

export function TemperatureView({ bundle, unit }: { bundle: CityBundle; unit: TempUnit }) {
  const { hourly, daily, current } = bundle.weather;
  const start = findCurrentHourIndex(hourly.time, current.time);

  const hourlyData = hourly.time.slice(start, start + 48).map((time, offset) => {
    const idx = start + offset;
    return {
      label: offset === 0 ? 'Now' : offset % 6 === 0 ? `${formatDayLabel(time.split('T')[0])} ${formatHourLabel(time)}` : formatHourLabel(time),
      temp: convertTemp(hourly.temperature_2m[idx], unit),
      feelsLike: convertTemp(hourly.apparent_temperature[idx], unit),
      dewPoint: convertTemp(hourly.dew_point_2m[idx], unit),
    };
  });

  const dailyData = daily.time.map((date, i) => ({
    day: i === 0 ? 'Today' : formatDayLabel(date),
    max: convertTemp(daily.temperature_2m_max[i], unit),
    min: convertTemp(daily.temperature_2m_min[i], unit),
    spread: Number((convertTemp(daily.temperature_2m_max[i], unit) - convertTemp(daily.temperature_2m_min[i], unit)).toFixed(1)),
  }));

  const weekHigh = Math.max(...daily.temperature_2m_max);
  const weekLow = Math.min(...daily.temperature_2m_min);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <MetricCard
          label="Current Temp"
          value={formatTemp(current.temperature_2m, unit, 1)}
          sublabel={`Feels like ${formatTemp(current.apparent_temperature, unit, 1)}`}
          icon={<Thermometer className="h-4 w-4 text-amber-300" />}
        />
        <MetricCard
          label="Today Range"
          value={`${formatTemp(daily.temperature_2m_min[0], unit)} – ${formatTemp(daily.temperature_2m_max[0], unit)}`}
          sublabel={`Humidity ${current.relative_humidity_2m}%`}
        />
        <MetricCard
          label="7-Day Peak"
          value={formatTemp(weekHigh, unit, 1)}
          accentClass="text-amber-300"
          sublabel="Highest projected max"
        />
        <MetricCard
          label="7-Day Low"
          value={formatTemp(weekLow, unit, 1)}
          accentClass="text-sky-300"
          sublabel="Lowest projected min"
        />
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">48-Hour Temperature Curve</h3>
        <p className="mb-4 text-xs text-slate-400">Actual temperature, feels-like index, and dew point (°{unit})</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={5} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit={`°${unit}`} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="temp" name={`Temp (°${unit})`} stroke="#38bdf8" strokeWidth={2.5} fill="url(#tempGrad)" />
              <Line type="monotone" dataKey="feelsLike" name="Feels Like" stroke="#fbbf24" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="dewPoint" name="Dew Point" stroke="#818cf8" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">7-Day Daily High / Low Forecast</h3>
        <p className="mb-4 text-xs text-slate-400">Daily extremes and diurnal spread</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit={`°${unit}`} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="max" name="Daily Max" fill="#fb923c" radius={[6, 6, 0, 0]} />
              <Bar dataKey="min" name="Daily Min" fill="#38bdf8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function RainfallView({ bundle }: { bundle: CityBundle }) {
  const { hourly, daily, current } = bundle.weather;
  const start = findCurrentHourIndex(hourly.time, current.time);

  const hourlyData = hourly.time.slice(start, start + 48).map((time, offset) => {
    const idx = start + offset;
    return {
      label: offset === 0 ? 'Now' : offset % 6 === 0 ? `${formatDayLabel(time.split('T')[0])} ${formatHourLabel(time)}` : formatHourLabel(time),
      precip: Number((hourly.precipitation[idx] ?? 0).toFixed(2)),
      prob: hourly.precipitation_probability[idx] ?? 0,
    };
  });

  const dailyData = daily.time.map((date, i) => ({
    day: i === 0 ? 'Today' : formatDayLabel(date),
    rainSum: Number((daily.precipitation_sum[i] ?? 0).toFixed(1)),
    prob: daily.precipitation_probability_max[i] ?? 0,
  }));

  const total7d = daily.precipitation_sum.reduce((s, v) => s + (v ?? 0), 0);
  const peakProb = Math.max(...daily.precipitation_probability_max);
  const next24Rain = hourly.precipitation.slice(start, start + 24).reduce((s, v) => s + (v ?? 0), 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <MetricCard
          label="Rain Right Now"
          value={`${current.precipitation.toFixed(1)} mm`}
          sublabel={`Cloud cover ${current.cloud_cover}%`}
          icon={<CloudRain className="h-4 w-4 text-sky-400" />}
        />
        <MetricCard
          label="Next 24h Total"
          value={`${next24Rain.toFixed(1)} mm`}
          accentClass="text-sky-300"
          sublabel="Cumulative hourly forecast"
        />
        <MetricCard
          label="7-Day Total"
          value={`${total7d.toFixed(1)} mm`}
          sublabel="Total expected precipitation"
        />
        <MetricCard
          label="Peak Probability"
          value={`${peakProb}%`}
          accentClass={peakProb >= 70 ? 'text-amber-300' : 'text-slate-100'}
          sublabel="Highest 7-day rain chance"
          icon={<Droplets className="h-4 w-4 text-indigo-300" />}
        />
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">48-Hour Rainfall Intensity & Probability</h3>
        <p className="mb-4 text-xs text-slate-400">Hourly rainfall (mm) overlaid with precipitation probability (%)</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={hourlyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={5} />
              <YAxis yAxisId="left" tick={{ fill: '#94a3b8', fontSize: 11 }} unit=" mm" />
              <YAxis yAxisId="right" orientation="right" domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} unit="%" />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar yAxisId="left" dataKey="precip" name="Rain (mm)" fill="#38bdf8" radius={[4, 4, 0, 0]} />
              <Line yAxisId="right" type="monotone" dataKey="prob" name="Probability (%)" stroke="#818cf8" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">7-Day Daily Rainfall Accumulation</h3>
        <p className="mb-4 text-xs text-slate-400">Expected daily totals across the forecast week</p>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit=" mm" />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="rainSum" name="Daily Rainfall (mm)" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function AirQualityView({ bundle }: { bundle: CityBundle }) {
  const aq = bundle.airQuality;
  if (!aq) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
        Air quality forecast is temporarily unavailable for this location from Open-Meteo.
      </div>
    );
  }

  const usAqi = Math.round(aq.current.us_aqi ?? 0);
  const euAqi = Math.round(aq.current.european_aqi ?? 0);
  const cat = getAqiCategory(usAqi);
  const start = findCurrentHourIndex(aq.hourly.time, aq.current.time);

  const hourlyData = aq.hourly.time.slice(start, start + 72).map((time, offset) => {
    const idx = start + offset;
    return {
      label: offset === 0 ? 'Now' : offset % 8 === 0 ? `${formatDayLabel(time.split('T')[0])} ${formatHourLabel(time)}` : formatHourLabel(time),
      usAqi: aq.hourly.us_aqi[idx] ?? 0,
      euAqi: aq.hourly.european_aqi[idx] ?? 0,
    };
  });

  const pmData = aq.hourly.time.slice(start, start + 48).map((time, offset) => {
    const idx = start + offset;
    return {
      label: offset === 0 ? 'Now' : formatHourLabel(time),
      pm25: Number((aq.hourly.pm2_5[idx] ?? 0).toFixed(1)),
      pm10: Number((aq.hourly.pm10[idx] ?? 0).toFixed(1)),
    };
  });

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl border p-4 ${cat.bg}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Wind className={`h-5 w-5 ${cat.color}`} />
            <div>
              <div className={`text-sm font-semibold ${cat.color}`}>
                US AQI {usAqi} — {cat.label}
              </div>
              <div className="text-xs text-slate-300">{cat.advice}</div>
            </div>
          </div>
          <span className="text-xs text-slate-300">European AQI: {euAqi}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <MetricCard label="PM2.5" value={`${(aq.current.pm2_5 ?? 0).toFixed(1)} µg/m³`} sublabel="Fine inhalable particles" />
        <MetricCard label="PM10" value={`${(aq.current.pm10 ?? 0).toFixed(1)} µg/m³`} sublabel="Coarse dust & smoke" />
        <MetricCard label="Ozone (O₃)" value={`${(aq.current.ozone ?? 0).toFixed(0)} µg/m³`} sublabel="Ground-level ozone" />
        <MetricCard label="NO₂" value={`${(aq.current.nitrogen_dioxide ?? 0).toFixed(1)} µg/m³`} sublabel="Traffic & combustion gas" />
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">72-Hour AQI Forecast</h3>
        <p className="mb-4 text-xs text-slate-400">US AQI vs. European AQI index progression</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={7} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="usAqi" name="US AQI" stroke="#34d399" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="euAqi" name="EU AQI" stroke="#38bdf8" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">PM2.5 & PM10 Concentration (48h)</h3>
        <p className="mb-4 text-xs text-slate-400">Micrograms per cubic meter (µg/m³)</p>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={pmData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={5} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="pm10" name="PM10" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.14} />
              <Area type="monotone" dataKey="pm25" name="PM2.5" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.22} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function AirPollutionTrendsView({ bundle }: { bundle: CityBundle }) {
  const aq = bundle.airQuality;
  if (!aq) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
        Multi-pollutant telemetry is unavailable for this location from Open-Meteo.
      </div>
    );
  }

  const start = findCurrentHourIndex(aq.hourly.time, aq.current.time);
  const series = aq.hourly.time.slice(start, start + 72).map((time, offset) => {
    const idx = start + offset;
    return {
      label: offset === 0 ? 'Now' : offset % 8 === 0 ? `${formatDayLabel(time.split('T')[0])} ${formatHourLabel(time)}` : formatHourLabel(time),
      pm25: Number((aq.hourly.pm2_5[idx] ?? 0).toFixed(1)),
      pm10: Number((aq.hourly.pm10[idx] ?? 0).toFixed(1)),
      no2: Number((aq.hourly.nitrogen_dioxide[idx] ?? 0).toFixed(1)),
      o3: Number((aq.hourly.ozone[idx] ?? 0).toFixed(1)),
      so2: Number((aq.hourly.sulphur_dioxide[idx] ?? 0).toFixed(1)),
      co: Number(((aq.hourly.carbon_monoxide[idx] ?? 0) / 100).toFixed(2)), // scaled 100 µg/m³ for readability
      dust: Number((aq.hourly.dust[idx] ?? 0).toFixed(1)),
    };
  });

  const avgPm25 = series.reduce((s, d) => s + d.pm25, 0) / Math.max(1, series.length);
  const peakNo2 = Math.max(...series.map((d) => d.no2));
  const peakO3 = Math.max(...series.map((d) => d.o3));
  const peakDust = Math.max(...series.map((d) => d.dust));

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <MetricCard label="72h Avg PM2.5" value={`${avgPm25.toFixed(1)} µg/m³`} sublabel="WHO 24h ref: 15 µg/m³" accentClass={avgPm25 > 15 ? 'text-amber-300' : 'text-emerald-400'} />
        <MetricCard label="Peak NO₂" value={`${peakNo2.toFixed(1)} µg/m³`} sublabel="Urban combustion marker" />
        <MetricCard label="Peak Ozone (O₃)" value={`${peakO3.toFixed(0)} µg/m³`} sublabel="Photochemical smog peak" />
        <MetricCard label="Peak Dust" value={`${peakDust.toFixed(1)} µg/m³`} sublabel="Mineral aerosol load" />
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">Gaseous Pollutants Trend (72h)</h3>
        <p className="mb-4 text-xs text-slate-400">NO₂, Ozone (O₃), SO₂ (µg/m³), and CO (×100 µg/m³)</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={series} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={7} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="o3" name="O₃" stroke="#38bdf8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="no2" name="NO₂" stroke="#f97316" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="so2" name="SO₂" stroke="#a78bfa" strokeWidth={1.8} dot={false} />
              <Line type="monotone" dataKey="co" name="CO (×100)" stroke="#34d399" strokeWidth={1.8} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">Particulates & Mineral Dust (72h)</h3>
        <p className="mb-4 text-xs text-slate-400">Tracking coarse vs. fine aerosol dispersion</p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 11 }} interval={7} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="pm10" name="PM10" stroke="#fbbf24" fill="#fbbf24" fillOpacity={0.14} />
              <Area type="monotone" dataKey="pm25" name="PM2.5" stroke="#fb7185" fill="#fb7185" fillOpacity={0.2} />
              <Area type="monotone" dataKey="dust" name="Dust" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.14} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function UrbanFloodView({ bundle }: { bundle: CityBundle }) {
  const days = buildFloodRiskForecast(bundle);
  const peakDay = days.reduce((m, d) => (d.riskScore > m.riskScore ? d : m), days[0]);
  const hasRiverData = days.some((d) => d.discharge !== null);
  const latestDischarge = days.find((d) => d.discharge !== null)?.discharge ?? null;

  const badgeTone =
    peakDay.riskLevel === 'High'
      ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
      : peakDay.riskLevel === 'Elevated'
        ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300';

  return (
    <div className="space-y-5">
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${badgeTone}`}>
        <div className="flex items-center gap-2.5">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <div>
            <div className="text-sm font-semibold">
              Peak 7-Day Flood Risk: {peakDay.riskLevel} ({peakDay.riskScore}/100) on {peakDay.day}
            </div>
            <div className="text-xs opacity-90">
              {hasRiverData
                ? 'Combined GloFAS river discharge anomaly + cumulative precipitation forecast.'
                : 'No river discharge cell near these coordinates — risk reflects precipitation accumulation.'}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        <MetricCard
          label="Today Risk Score"
          value={`${days[0]?.riskScore ?? 0}/100`}
          sublabel={days[0]?.riskLevel ?? 'Low'}
          icon={<Waves className="h-4 w-4 text-sky-400" />}
        />
        <MetricCard
          label="River Discharge"
          value={latestDischarge !== null ? `${latestDischarge.toFixed(1)} m³/s` : 'N/A'}
          sublabel={hasRiverData ? 'GloFAS daily estimate' : 'No river cell nearby'}
        />
        <MetricCard
          label="Max Daily Rain"
          value={`${Math.max(...days.map((d) => d.rainSum)).toFixed(1)} mm`}
          accentClass="text-sky-300"
          sublabel="Peak forecast day"
        />
        <MetricCard
          label="7-Day Total Rain"
          value={`${days.reduce((s, d) => s + d.rainSum, 0).toFixed(1)} mm`}
          sublabel="Cumulative runoff driver"
        />
      </div>

      <div className="glass-card rounded-2xl p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-100">Flood Risk Index vs. Rainfall (7 Days)</h3>
        <p className="mb-4 text-xs text-slate-400">Composite risk score (0–100) alongside daily rainfall (mm)</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={days} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis yAxisId="left" domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fill: '#94a3b8', fontSize: 11 }} unit=" mm" />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar yAxisId="right" dataKey="rainSum" name="Rainfall (mm)" fill="#38bdf8" fillOpacity={0.65} radius={[6, 6, 0, 0]} />
              <Line yAxisId="left" type="monotone" dataKey="riskScore" name="Flood Risk Score" stroke="#f43f5e" strokeWidth={2.5} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {hasRiverData && (
        <div className="glass-card rounded-2xl p-5">
          <h3 className="mb-1 text-sm font-semibold text-slate-100">GloFAS River Discharge Envelope</h3>
          <p className="mb-4 text-xs text-slate-400">Projected mean and peak discharge (m³/s)</p>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={days} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} unit=" m³" />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="dischargeMax" name="Ensemble Max" stroke="#6366f1" fill="#6366f1" fillOpacity={0.14} />
                <Area type="monotone" dataKey="discharge" name="River Discharge" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.22} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <MethodologyNote text="Blends Open-Meteo Flood API (GloFAS river discharge) with rolling 3-day precipitation accumulation and max rain probability." />
    </div>
  );
}
