import { Phone, MapPin } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export function FloatingButtons() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex fixed right-6 bottom-8 z-50 flex-col gap-3">

        <a
          href="https://wa.me/917413859293"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] hover:scale-110 transition-all h-14 w-14 rounded-full flex items-center justify-center shadow-2xl"
        >
          <FaWhatsapp className="text-white text-3xl" />
        </a>

        <a
          href="tel:+917413859293"
          className="bg-maroon hover:scale-110 transition-all h-14 w-14 rounded-full flex items-center justify-center shadow-2xl"
        >
          <Phone className="text-white h-6 w-6" />
        </a>

        <a
          href="https://maps.google.com/?q=Hotel+Highway+Ganpati+Pootli+Kotputli"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold hover:scale-110 transition-all h-14 w-14 rounded-full flex items-center justify-center shadow-2xl"
        >
          <MapPin className="text-dark-gray h-6 w-6" />
        </a>

      </div>

      {/* Mobile */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 bg-white shadow-2xl border-t flex">

        <a
          href="tel:+917413859293"
          className="flex-1 py-4 flex flex-col items-center text-maroon font-semibold"
        >
          <Phone className="h-5 w-5 mb-1" />
          Call
        </a>

        <a
          href="https://wa.me/917413859293"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-4 flex flex-col items-center text-[#25D366] font-semibold"
        >
          <FaWhatsapp className="text-2xl mb-1" />
          WhatsApp
        </a>

        <a
          href="https://maps.google.com/?q=Hotel+Highway+Ganpati+Pootli+Kotputli"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-4 flex flex-col items-center text-gold font-semibold"
        >
          <MapPin className="h-5 w-5 mb-1" />
          Directions
        </a>

      </div>
    </>
  );
}