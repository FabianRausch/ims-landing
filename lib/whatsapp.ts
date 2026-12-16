export const phone = "+54 9 3547 656462";
const digits = phone.replace(/\D/g, "");

export const whatsappMessage = (message: string) =>
  `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
