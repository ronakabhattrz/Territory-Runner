export const COLORS = {
  background: '#0A0A0A',
  surface: '#1C1C1E',
  border: '#2C2C2E',
  primary: '#FF6B35',
  accent: '#FFD60A',
  success: '#34C759',
  danger: '#FF3B30',
  text: '#FFFFFF',
  textSecondary: '#8E8E93',
  textTertiary: '#48484A',
};

export const PRODUCT_IDS = {
  STARTER_WEEKLY: 'com.territoryrunner.starter.weekly',
  PRO_MONTHLY: 'com.territoryrunner.pro.monthly',
  PRO_YEARLY: 'com.territoryrunner.pro.yearly',
  SQUAD_PRO_MONTHLY: 'com.territoryrunner.squadpro.monthly',
  SQUAD_PRO_YEARLY: 'com.territoryrunner.squadpro.yearly',
  SHIELDS_5PACK: 'com.territoryrunner.shields.5pack',
  BOOST_7DAY: 'com.territoryrunner.boost.7day',
  COLORS_PREMIUM: 'com.territoryrunner.colors.premium',
  SQUAD_EXTRASLOT: 'com.territoryrunner.squad.extraslot',
};

export const MAPBOX_ACCESS_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN ?? '';
export const MAPBOX_STYLE = 'mapbox://styles/mapbox/dark-v11';
export const HEX_RESOLUTION = 9;
export const FREE_MONTHLY_HEX_LIMIT = 50;

export const TERRITORY_COLORS: string[] = [
  '#FF6B35', '#FF3B30', '#FF9F0A', '#34C759', '#00D4FF',
  '#007AFF', '#AF52DE', '#FF2D55', '#5856D6', '#32ADE6',
  '#30D158', '#FFD60A', '#FF6961', '#77DD77', '#AEC6CF', '#B39EB5',
];

export const CITY_COORDS: Record<string, [number, number]> = {
  Toronto: [-79.3832, 43.6532],
  'New York': [-74.006, 40.7128],
  Chicago: [-87.6298, 41.8781],
  'Los Angeles': [-118.2437, 34.0522],
  Vancouver: [-123.1216, 49.2827],
  London: [-0.1276, 51.5074],
};

export const HEX_COLORS = {
  own: '#FF6B35',
  rival: '#FF3B30',
  shielded: '#007AFF',
  fortified: '#FFD60A',
  unclaimed: '#2C2C2E',
};
