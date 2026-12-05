/**
 * ASCELYN Agency Configuration
 * ---------------------------------------------------------------------------
 * Replace the clearly marked placeholders below with your official studio
 * endpoints, social links, WhatsApp contact number, and office coordinates
 * prior to final production deployment.
 */

const runtimeAppsScriptUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_APPS_SCRIPT_URL) ||
  (typeof __ASCELYN_APPS_SCRIPT_URL__ !== 'undefined' ? __ASCELYN_APPS_SCRIPT_URL__ : '');

export const GOOGLE_MAPS_API_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_MAPS_API_KEY) ||
  (typeof __ASCELYN_MAPS_KEY__ !== 'undefined' ? __ASCELYN_MAPS_KEY__ : '');

export const APPS_SCRIPT_PLACEHOLDER = 'YOUR_DEPLOYED_GOOGLE_APPS_SCRIPT_WEB_APP_URL';

export const agencyConfig = {
  brandName: 'ASCELYN',
  tagline: 'Turning Ideas Into Digital Impact.',

  /**
   * Google Apps Script Web App Endpoint (Google Sheets Backend)
   * Deploy /google-apps-script/Code.gs as a Web App and paste the /exec URL here
   * or set VITE_GOOGLE_APPS_SCRIPT_URL in your environment.
   */
  googleSheetsScriptUrl:
    runtimeAppsScriptUrl ||
    'https://script.google.com/macros/s/AKfycbzrSdkwThERhwWV3pdnNSWWs9sbOt9ECveWyxfHOjbnu5KHtgnq4oBer84eLngz0zp9fA/exec',

  /**
   * Contact Details (Official Studio Contact)
   */
  contact: {
    email: 'ascelynworks@gmail.com',
    phoneDisplay: '+91 80008 24148',
    phoneRaw: '+918000824148',
    businessHours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
    isPlaceholder: false,
  },

  /**
   * WhatsApp Integration (Official Studio WhatsApp: +91 80008 24148)
   */
  whatsapp: {
    phoneNumber: '918000824148',
    prefilledMessage:
      "Hello Ascelyn! I'm interested in your digital marketing services. I'd love to discuss my project.",
    isPlaceholder: false,
  },

  /**
   * Social Media Channels (Editable Placeholder URLs)
   */
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@ascelyn.co',
      url: 'https://www.instagram.com/ascelyn.co/',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'ASCELYN Digital',
      url: 'https://www.linkedin.com/company/ascelyn-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'ASCELYN Agency',
      url: 'https://www.facebook.com/ascelyn-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'behance',
      label: 'Behance',
      handle: 'behance.net/mugdhamaheshw2',
      url: 'https://www.behance.net/mugdhamaheshw2',
      isPlaceholder: false,
    },
  ],

  /**
   * Location / Google Map Configuration
   */
  location: {
    heading: 'Studio Location',
    shortLabel: 'Udaipur, Rajasthan',
    fullAddress: '19-I Road, New Keshav Nagar, Nr. Roop Sagar Pal, Udaipur, Rajasthan',
    placeholderLabel: '19-I Road, New Keshav Nagar, Nr. Roop Sagar Pal, Udaipur, Rajasthan',
    addressNote: '19-I Road, New Keshav Nagar, Nr. Roop Sagar Pal, Udaipur, Rajasthan',
    lat: 24.5983,
    lng: 73.7194,
    zoom: 15,
    isPlaceholder: false,
  },
};

export function getSocialLink(id: 'instagram' | 'linkedin' | 'facebook' | 'behance') {
  return agencyConfig.socialLinks.find((item) => item.id === id);
}

export function getWhatsAppUrl(): string {
  const cleanNumber = agencyConfig.whatsapp.phoneNumber.replace(/\D/g, '');
  const encodedMsg = encodeURIComponent(agencyConfig.whatsapp.prefilledMessage);
  return `https://wa.me/${cleanNumber}?text=${encodedMsg}`;
}

export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    agencyConfig.location.fullAddress
  )}`;
}

export function isGoogleSheetsConfigured(): boolean {
  const url = agencyConfig.googleSheetsScriptUrl.trim();
  return Boolean(
    url &&
      url !== APPS_SCRIPT_PLACEHOLDER &&
      url.startsWith('https://script.google.com/')
  );
}
