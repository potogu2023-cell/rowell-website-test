export const WHATSAPP_PHONE_E164 = "+8618930539593";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello ROWELL! I need help selecting a chromatography consumable. Analyte: ___, matrix: ___, instrument: ___, current column or method: ___.";
export const WHATSAPP_QR_CODE_SRC = "/images/gw-wa.png";

export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_PHONE_E164.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;
