import type {
  AirQualityResponse,
  CityBundle,
  CityLocation,
  FloodResponse,
  WeatherForecastResponse,
} from '../types';

export const TAMIL_NADU_CITIES: CityLocation[] = [
  // North
  {
    id: 'chennai',
    name: 'Chennai',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'North',
    latitude: 13.0827,
    longitude: 80.2707,
    timezone: 'Asia/Kolkata',
    population: 6500000,
  },
  {
    id: 'vellore',
    name: 'Vellore',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'North',
    latitude: 12.9165,
    longitude: 79.1325,
    timezone: 'Asia/Kolkata',
    population: 504000,
  },
  {
    id: 'kanchipuram',
    name: 'Kanchipuram',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'North',
    latitude: 12.8342,
    longitude: 79.7036,
    timezone: 'Asia/Kolkata',
    population: 235000,
  },
  {
    id: 'hosur',
    name: 'Hosur',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'North',
    latitude: 12.7409,
    longitude: 77.8253,
    timezone: 'Asia/Kolkata',
    population: 245000,
  },
  {
    id: 'cuddalore',
    name: 'Cuddalore',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'North',
    latitude: 11.748,
    longitude: 79.7714,
    timezone: 'Asia/Kolkata',
    population: 173000,
  },
  // West (Kongu)
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'West',
    latitude: 11.0168,
    longitude: 76.9558,
    timezone: 'Asia/Kolkata',
    population: 2150000,
  },
  {
    id: 'salem',
    name: 'Salem',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'West',
    latitude: 11.6643,
    longitude: 78.146,
    timezone: 'Asia/Kolkata',
    population: 917000,
  },
  {
    id: 'tiruppur',
    name: 'Tiruppur',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'West',
    latitude: 11.1085,
    longitude: 77.3411,
    timezone: 'Asia/Kolkata',
    population: 963000,
  },
  {
    id: 'erode',
    name: 'Erode',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'West',
    latitude: 11.341,
    longitude: 77.7172,
    timezone: 'Asia/Kolkata',
    population: 522000,
  },
  // Central & Delta
  {
    id: 'trichy',
    name: 'Tiruchirappalli',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Central',
    latitude: 10.7905,
    longitude: 78.7047,
    timezone: 'Asia/Kolkata',
    population: 1022000,
  },
  {
    id: 'thanjavur',
    name: 'Thanjavur',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Central',
    latitude: 10.787,
    longitude: 79.1378,
    timezone: 'Asia/Kolkata',
    population: 291000,
  },
  {
    id: 'karur',
    name: 'Karur',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Central',
    latitude: 10.9601,
    longitude: 78.0766,
    timezone: 'Asia/Kolkata',
    population: 234000,
  },
  {
    id: 'dindigul',
    name: 'Dindigul',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Central',
    latitude: 10.3673,
    longitude: 77.9803,
    timezone: 'Asia/Kolkata',
    population: 292000,
  },
  // South
  {
    id: 'madurai',
    name: 'Madurai',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'South',
    latitude: 9.9252,
    longitude: 78.1198,
    timezone: 'Asia/Kolkata',
    population: 1561000,
  },
  {
    id: 'tirunelveli',
    name: 'Tirunelveli',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'South',
    latitude: 8.7139,
    longitude: 77.7567,
    timezone: 'Asia/Kolkata',
    population: 498000,
  },
  {
    id: 'thoothukudi',
    name: 'Thoothukudi',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'South',
    latitude: 8.7642,
    longitude: 78.1348,
    timezone: 'Asia/Kolkata',
    population: 411000,
  },
  {
    id: 'nagercoil',
    name: 'Nagercoil',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'South',
    latitude: 8.1833,
    longitude: 77.4119,
    timezone: 'Asia/Kolkata',
    population: 224000,
  },
  {
    id: 'ramanathapuram',
    name: 'Ramanathapuram',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'South',
    latitude: 9.3639,
    longitude: 78.8395,
    timezone: 'Asia/Kolkata',
    population: 120000,
  },
  // Hills
  {
    id: 'ooty',
    name: 'Ooty',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Hills',
    latitude: 11.4102,
    longitude: 76.695,
    timezone: 'Asia/Kolkata',
    population: 90000,
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    country: 'India',
    admin1: 'Tamil Nadu',
    region: 'Hills',
    latitude: 10.2381,
    longitude: 77.4892,
    timezone: 'Asia/Kolkata',
    population: 40000,
  },
];

export const PRESET_CITIES: CityLocation[] = TAMIL_NADU_CITIES;

interface GeocodingResult {
  id: number;
  name: string;
  country?: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  population?: number;
}

export async function searchCities(query: string): Promise<CityLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', '6');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error('City search failed');
  const data = (await res.json()) as { results?: GeocodingResult[] };

  const mapped = (data.results ?? []).map((item) => ({
    id: `${item.id}`,
    name: item.name,
    country: item.country ?? '',
    admin1: item.admin1,
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone ?? 'auto',
    population: item.population,
  }));

  // Prioritize Tamil Nadu, then India matches for easy local browsing
  return mapped.sort((a, b) => {
    const score = (c: CityLocation) => {
      if (c.admin1?.toLowerCase().includes('tamil nadu')) return 0;
      if (c.country.toLowerCase() === 'india') return 1;
      return 2;
    };
    return score(a) - score(b);
  });
}

async function fetchWeather(city: CityLocation): Promise<WeatherForecastResponse> {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.searchParams.set('latitude', city.latitude.toString());
  url.searchParams.set('longitude', city.longitude.toString());
  url.searchParams.set('timezone', 'auto');
  url.searchParams.set('forecast_days', '7');
  url.searchParams.set(
    'current',
    [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'precipitation',
      'rain',
      'showers',
      'weather_code',
      'cloud_cover',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'is_day',
    ].join(','),
  );
  url.searchParams.set(
    'hourly',
    [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'dew_point_2m',
      'precipitation_probability',
      'precipitation',
      'rain',
      'showers',
      'cloud_cover',
      'wind_speed_10m',
      'shortwave_radiation',
      'uv_index',
      'et0_fao_evapotranspiration',
      'weather_code',
    ].join(','),
  );
  url.searchParams.set(
    'daily',
    [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'uv_index_max',
      'precipitation_sum',
      'rain_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'et0_fao_evapotranspiration',
    ].join(','),
  );

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`Weather API error (${res.status})`);
  return (await res.json()) as WeatherForecastResponse;
}

async function fetchAirQuality(city: CityLocation): Promise<AirQualityResponse | null> {
  try {
    const url = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
    url.searchParams.set('latitude', city.latitude.toString());
    url.searchParams.set('longitude', city.longitude.toString());
    url.searchParams.set('timezone', 'auto');
    url.searchParams.set('forecast_days', '5');
    url.searchParams.set(
      'current',
      [
        'us_aqi',
        'european_aqi',
        'pm10',
        'pm2_5',
        'carbon_monoxide',
        'nitrogen_dioxide',
        'sulphur_dioxide',
        'ozone',
        'dust',
      ].join(','),
    );
    url.searchParams.set(
      'hourly',
      [
        'us_aqi',
        'european_aqi',
        'pm10',
        'pm2_5',
        'carbon_monoxide',
        'nitrogen_dioxide',
        'sulphur_dioxide',
        'ozone',
        'dust',
        'aerosol_optical_depth',
      ].join(','),
    );

    const res = await fetch(url.toString());
    if (!res.ok) return null;
    return (await res.json()) as AirQualityResponse;
  } catch {
    return null;
  }
}

async function fetchFlood(city: CityLocation): Promise<FloodResponse | null> {
  try {
    const url = new URL('https://flood-api.open-meteo.com/v1/flood');
    url.searchParams.set('latitude', city.latitude.toString());
    url.searchParams.set('longitude', city.longitude.toString());
    url.searchParams.set('forecast_days', '14');
    url.searchParams.set(
      'daily',
      [
        'river_discharge',
        'river_discharge_mean',
        'river_discharge_max',
        'river_discharge_min',
        'river_discharge_p75',
      ].join(','),
    );

    const res = await fetch(url.toString());
    if (!res.ok) return null;
    return (await res.json()) as FloodResponse;
  } catch {
    return null;
  }
}

export async function fetchCityBundle(city: CityLocation): Promise<CityBundle> {
  const [weather, airQuality, flood] = await Promise.all([
    fetchWeather(city),
    fetchAirQuality(city),
    fetchFlood(city),
  ]);

  return {
    city: {
      ...city,
      timezone: weather.timezone || city.timezone,
    },
    weather,
    airQuality,
    flood,
    fetchedAt: new Date().toISOString(),
  };
}
