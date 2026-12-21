import type { ModuleMeta, TempUnit } from '../types';

export const MODULES: ModuleMeta[] = [
  {
    id: 'overview',
    title: 'Tamil Nadu Weather Overview',
    shortTitle: 'Overview',
    subtitle: 'Live conditions, 7-day forecast, and direct Open-Meteo telemetry',
    apiLabel: 'Open-Meteo Forecast',
  },
  {
    id: 'temperature',
    title: 'City Temperature Forecasting',
    shortTitle: 'Temperature',
    subtitle: 'Hourly and 7-day daily temperature curve, feels-like index, and dew point',
    apiLabel: 'Open-Meteo Forecast',
  },
  {
    id: 'rainfall',
    title: 'Rainfall Forecasting',
    shortTitle: 'Rainfall',
    subtitle: 'Hourly precipitation rate, rain probability, and 7-day cumulative rainfall totals',
    apiLabel: 'Open-Meteo Forecast',
  },
  {
    id: 'air-quality',
    title: 'Air Quality Forecasting (AQI)',
    shortTitle: 'Air Quality',
    subtitle: 'US & European AQI levels with particulate breakdown and health guidance',
    apiLabel: 'Open-Meteo Air Quality',
  },
  {
    id: 'urban-flood',
    title: 'Flood Risk Forecasting',
    shortTitle: 'Flood Risk',
    subtitle: 'Composite flood risk combining live rainfall intensity with GloFAS river discharge',
    apiLabel: 'Open-Meteo Flood & Rain',
  },
  {
    id: 'air-pollution',
    title: 'Air Pollution Trends',
    shortTitle: 'Pollution Trends',
    subtitle: 'Multi-pollutant 72h trends for PM2.5, PM10, NO₂, O₃, SO₂, CO, and dust',
    apiLabel: 'Open-Meteo Air Quality',
  },
];

export function formatTemp(celsius: number, unit: TempUnit, decimals = 0): string {
  const val = unit === 'F' ? (celsius * 9) / 5 + 32 : celsius;
  return `${val.toFixed(decimals)}°${unit}`;
}

export function convertTemp(celsius: number, unit: TempUnit): number {
  return unit === 'F' ? Number(((celsius * 9) / 5 + 32).toFixed(1)) : Number(celsius.toFixed(1));
}

export function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 51 && code <= 55) return 'Drizzle';
  if (code === 56 || code === 57) return 'Freezing drizzle';
  if (code === 61) return 'Light rain';
  if (code === 63) return 'Moderate rain';
  if (code === 65) return 'Heavy rain';
  if (code === 66 || code === 67) return 'Freezing rain';
  if (code === 71) return 'Light snow';
  if (code === 73) return 'Moderate snow';
  if (code === 75) return 'Heavy snow';
  if (code === 77) return 'Snow grains';
  if (code >= 80 && code <= 82) return 'Rain showers';
  if (code === 85 || code === 86) return 'Snow showers';
  if (code === 95) return 'Thunderstorm';
  if (code === 96 || code === 99) return 'Thunderstorm w/ hail';
  return 'Variable conditions';
}

export function getAqiCategory(aqi: number): { label: string; color: string; bg: string; advice: string } {
  if (aqi <= 50) {
    return {
      label: 'Good',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/15 border-emerald-500/30',
      advice: 'Air quality is satisfactory with little or no risk.',
    };
  }
  if (aqi <= 100) {
    return {
      label: 'Moderate',
      color: 'text-amber-300',
      bg: 'bg-amber-500/15 border-amber-500/30',
      advice: 'Acceptable air quality; unusually sensitive people should limit prolonged outdoor exertion.',
    };
  }
  if (aqi <= 150) {
    return {
      label: 'Unhealthy (Sensitive)',
      color: 'text-orange-400',
      bg: 'bg-orange-500/15 border-orange-500/30',
      advice: 'Sensitive groups may experience health effects; reduce heavy outdoor activity.',
    };
  }
  if (aqi <= 200) {
    return {
      label: 'Unhealthy',
      color: 'text-rose-400',
      bg: 'bg-rose-500/15 border-rose-500/30',
      advice: 'Everyone may begin to experience effects; limit prolonged outdoor exertion.',
    };
  }
  if (aqi <= 300) {
    return {
      label: 'Very Unhealthy',
      color: 'text-purple-400',
      bg: 'bg-purple-500/15 border-purple-500/30',
      advice: 'Health alert: avoid prolonged outdoor exertion.',
    };
  }
  return {
    label: 'Hazardous',
    color: 'text-red-400',
    bg: 'bg-red-500/15 border-red-500/30',
    advice: 'Health warning of emergency conditions; stay indoors with filtered air.',
  };
}

export function formatHourLabel(iso: string): string {
  // Open-Meteo returns local time strings like "2026-12-21T14:00"
  const [, timePart] = iso.split('T');
  if (!timePart) return iso;
  const hour = Number(timePart.slice(0, 2));
  if (hour === 0) return '12a';
  if (hour === 12) return '12p';
  return hour > 12 ? `${hour - 12}p` : `${hour}a`;
}

export function formatDayLabel(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatDateShort(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function isWeekend(iso: string): boolean {
  const datePart = iso.split('T')[0];
  const [y, m, d] = datePart.split('-').map(Number);
  const day = new Date(y, m - 1, d).getDay();
  return day === 0 || day === 6;
}

export function getHourNumber(iso: string): number {
  const [, timePart] = iso.split('T');
  return timePart ? Number(timePart.slice(0, 2)) : 0;
}

export function findCurrentHourIndex(hourlyTimes: string[], currentTime: string): number {
  const hourKey = currentTime.slice(0, 13);
  const idx = hourlyTimes.findIndex((t) => t.startsWith(hourKey));
  return idx >= 0 ? idx : 0;
}

export function getWindCompass(deg: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}
