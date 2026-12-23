const WHATSAPP_NUMBER = "254117226215";

export const GENERAL_ENQUIRY_MESSAGE =
  "Hello, I am interested in learning more about synthetic indices trading!";

export function getWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}