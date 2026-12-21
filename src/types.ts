export type ModuleId =
  | 'overview'
  | 'temperature'
  | 'rainfall'
  | 'air-quality'
  | 'urban-flood'
  | 'air-pollution';

export type TempUnit = 'C' | 'F';

export interface CityLocation {
  id: string;
  name: string;
  country: string;
  admin1?: string;
  region?: 'North' | 'West' | 'Central' | 'South' | 'Hills';
  latitude: number;
  longitude: number;
  timezone: string;
  population?: number;
}

export interface WeatherForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    precipitation: number;
    rain: number;
    showers: number;
    weather_code: number;
    cloud_cover: number;
    surface_pressure: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    is_day: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    apparent_temperature: number[];
    relative_humidity_2m: number[];
    dew_point_2m: number[];
    precipitation_probability: number[];
    precipitation: number[];
    rain: number[];
    showers: number[];
    cloud_cover: number[];
    wind_speed_10m: number[];
    shortwave_radiation: number[];
    uv_index: number[];
    et0_fao_evapotranspiration: number[];
    weather_code: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    apparent_temperature_max: number[];
    apparent_temperature_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
    precipitation_sum: number[];
    rain_sum: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
    et0_fao_evapotranspiration: number[];
  };
}

export interface AirQualityResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current: {
    time: string;
    us_aqi: number | null;
    european_aqi: number | null;
    pm10: number | null;
    pm2_5: number | null;
    carbon_monoxide: number | null;
    nitrogen_dioxide: number | null;
    sulphur_dioxide: number | null;
    ozone: number | null;
    dust: number | null;
  };
  hourly: {
    time: string[];
    us_aqi: (number | null)[];
    european_aqi: (number | null)[];
    pm10: (number | null)[];
    pm2_5: (number | null)[];
    carbon_monoxide: (number | null)[];
    nitrogen_dioxide: (number | null)[];
    sulphur_dioxide: (number | null)[];
    ozone: (number | null)[];
    dust: (number | null)[];
    aerosol_optical_depth: (number | null)[];
  };
}

export interface FloodResponse {
  latitude: number;
  longitude: number;
  daily?: {
    time: string[];
    river_discharge: (number | null)[];
    river_discharge_mean?: (number | null)[];
    river_discharge_max?: (number | null)[];
    river_discharge_min?: (number | null)[];
    river_discharge_p75?: (number | null)[];
  };
}

export interface CityBundle {
  city: CityLocation;
  weather: WeatherForecastResponse;
  airQuality: AirQualityResponse | null;
  flood: FloodResponse | null;
  fetchedAt: string;
}

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  shortTitle: string;
  subtitle: string;
  apiLabel: string;
}
