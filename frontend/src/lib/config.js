const getEnv = (key, fallback) => {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
    return import.meta.env[key];
  }
  if (typeof window !== 'undefined' && window.APP_CONFIG && window.APP_CONFIG[key]) {
    return window.APP_CONFIG[key];
  }
  return fallback;
};

const config = {
  PUSAT_MERCHANT_ID: getEnv('VITE_PUSAT_MERCHANT_ID', '00000000-0000-0000-0000-000000000000'),
  SITE_URL: getEnv('VITE_SITE_URL', window.location.origin),
  DEFAULT_IMG: getEnv('VITE_DEFAULT_IMG', 'https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&q=80'),
  DEFAULT_AVATAR: getEnv('VITE_DEFAULT_AVATAR', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80'),
  IMG_PROXY: getEnv('VITE_IMG_PROXY', 'https://images.weserv.nl'),
  QR_API: getEnv('VITE_QR_API_URL', 'https://api.qrserver.com/v1/create-qr-code'),
  SOCIAL_FACEBOOK: getEnv('VITE_SOCIAL_FACEBOOK', '#'),
  SOCIAL_INSTAGRAM: getEnv('VITE_SOCIAL_INSTAGRAM', '#'),
  SOCIAL_TWITTER: getEnv('VITE_SOCIAL_TWITTER', '#'),
  SOCIAL_YOUTUBE: getEnv('VITE_SOCIAL_YOUTUBE', '#'),
  SOCIAL_TIKTOK: getEnv('VITE_SOCIAL_TIKTOK', '#'),
  CONTACT_EMAIL: getEnv('VITE_CONTACT_EMAIL', 'support@linkswear.id'),
  CONTACT_PHONE: getEnv('VITE_CONTACT_PHONE', ''),
  CONTACT_WHATSAPP: getEnv('VITE_CONTACT_WHATSAPP', ''),
  CONTACT_ADDRESS: getEnv('VITE_CONTACT_ADDRESS', ''),
  CONTACT_HOURS: getEnv('VITE_CONTACT_HOURS', ''),
  PLATFORM_NAME: getEnv('VITE_PLATFORM_NAME', 'Linkswear'),
  SITE_DESCRIPTION: getEnv('VITE_SITE_DESCRIPTION', 'Platform marketplace Fashion dan Gaya Hidup premium'),
};

export default config;
