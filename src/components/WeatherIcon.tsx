import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';

interface WeatherIconProps {
  code: number;
  isDay?: number;
  className?: string;
}

export function WeatherIcon({ code, isDay = 1, className = 'w-6 h-6' }: WeatherIconProps) {
  if (code === 0) {
    return isDay === 0 ? (
      <Moon className={`${className} text-indigo-300`} />
    ) : (
      <Sun className={`${className} text-amber-300`} />
    );
  }
  if (code === 1 || code === 2) {
    return <CloudSun className={`${className} text-amber-200`} />;
  }
  if (code === 3) {
    return <Cloud className={`${className} text-slate-300`} />;
  }
  if (code === 45 || code === 48) {
    return <CloudFog className={`${className} text-slate-400`} />;
  }
  if ((code >= 51 && code <= 57)) {
    return <CloudDrizzle className={`${className} text-sky-300`} />;
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={`${className} text-sky-400`} />;
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return <CloudSnow className={`${className} text-cyan-200`} />;
  }
  if (code >= 95) {
    return <CloudLightning className={`${className} text-amber-400`} />;
  }
  return <Cloud className={`${className} text-slate-300`} />;
}
