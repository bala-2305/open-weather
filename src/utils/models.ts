import type { CityBundle } from '../types';
import { formatDayLabel } from './weather';

export interface FloodDayPoint {
  date: string;
  day: string;
  riskScore: number; // 0-100
  rainSum: number;
  rainProb: number;
  discharge: number | null;
  dischargeMean: number | null;
  dischargeMax: number | null;
  riskLevel: 'Low' | 'Moderate' | 'Elevated' | 'High';
}

export function buildFloodRiskForecast(bundle: CityBundle): FloodDayPoint[] {
  const { daily } = bundle.weather;
  const floodDaily = bundle.flood?.daily;

  const validDischarges = (floodDaily?.river_discharge ?? []).filter(
    (v): v is number => typeof v === 'number' && Number.isFinite(v),
  );
  const avgDischarge =
    validDischarges.length > 0
      ? validDischarges.reduce((a, b) => a + b, 0) / validDischarges.length
      : null;

  return daily.time.map((date, i) => {
    const rainSum = daily.precipitation_sum[i] ?? 0;
    const rainProb = daily.precipitation_probability_max[i] ?? 0;
    const floodIdx = floodDaily?.time.indexOf(date) ?? -1;
    const discharge = floodIdx >= 0 ? floodDaily?.river_discharge[floodIdx] ?? null : null;
    const dischargeMean = floodIdx >= 0 ? floodDaily?.river_discharge_mean?.[floodIdx] ?? null : null;
    const dischargeMax = floodIdx >= 0 ? floodDaily?.river_discharge_max?.[floodIdx] ?? null : null;

    // Rain component (0-60)
    const rollingRain =
      (daily.precipitation_sum[i] ?? 0) +
      (daily.precipitation_sum[i - 1] ?? 0) * 0.55 +
      (daily.precipitation_sum[i - 2] ?? 0) * 0.25;
    const rainScore = Math.min(60, (rollingRain / 45) * 48 + (rainProb / 100) * 12);

    // River discharge anomaly component (0-40)
    let riverScore = 10;
    if (discharge !== null && avgDischarge && avgDischarge > 0) {
      const ratio = discharge / avgDischarge;
      riverScore = Math.min(40, Math.max(4, ratio * 18));
    }

    const riskScore = Math.round(Math.min(100, rainScore + riverScore));
    const riskLevel: FloodDayPoint['riskLevel'] =
      riskScore >= 72 ? 'High' : riskScore >= 50 ? 'Elevated' : riskScore >= 28 ? 'Moderate' : 'Low';

    return {
      date,
      day: i === 0 ? 'Today' : formatDayLabel(date),
      riskScore,
      rainSum: Number(rainSum.toFixed(1)),
      rainProb,
      discharge: discharge !== null ? Number(discharge.toFixed(1)) : null,
      dischargeMean: dischargeMean !== null ? Number(dischargeMean.toFixed(1)) : null,
      dischargeMax: dischargeMax !== null ? Number(dischargeMax.toFixed(1)) : null,
      riskLevel,
    };
  });
}
