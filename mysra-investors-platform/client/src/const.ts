export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "App";

export const APP_LOGO =
  import.meta.env.VITE_APP_LOGO ||
  "https://placehold.co/128x128/E1E7EF/1F2937?text=App";

// HeyGen Configuration
export const HEYGEN_API_KEY = import.meta.env.VITE_HEYGEN_API_KEY || "";
export const HEYGEN_AVATAR_ID = import.meta.env.VITE_HEYGEN_AVATAR_ID || "9122f828a74a434b8607b5de395a444e";

// VAPI Configuration
export const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY || "";
export const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID || "98a71ea9-9c2a-4752-a1fc-7d477b3e0542";

// Cal.com Configuration
export const CALCOM_BOOKING_URL = import.meta.env.VITE_CALCOM_BOOKING_URL || "https://cal.com/srah-rrs-0007/consulta-personal";

// WhatsApp Configuration
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "+15556344242";
export const WHATSAPP_MESSAGE = encodeURIComponent("Hola! Quiero inscribirme en MysraProductions");

export function getWhatsAppUrl(): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER.replace(/\D/g, '')}&text=${WHATSAPP_MESSAGE}`;
}

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  const appId = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};