import { Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function BookingModal({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
      >

        <button
          onClick={onClose}
          className="absolute"
        >
          <X />
        </button>

        <h2 className="font-display text-3xl font-bold text-center">
          Book Your Stay
        </h2>

        <p className="text-center mt-3 text-muted-foreground">
          Contact our booking manager directly.
        </p>

        <div className="mt-8 space-y-4"></div>
                <a
          href="tel:+917413859293"
          className="flex items-center justify-center gap-3 rounded-2xl bg-maroon py-4 text-lg font-semibold text-white hover:bg-maroon-deep transition"
        >
          <Phone className="h-5 w-5" />
          Call Ashish Kasana
        </a>

        <a
          href="https://wa.me/917413859293"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] py-4 text-lg font-semibold text-white hover:bg-[#1EBE5D] transition"
        >
          <FaWhatsapp className="h-6 w-6" />
          WhatsApp Booking
        </a>

        <div className="rounded-2xl border border-border bg-secondary/40 p-5">

          <h3 className="font-semibold text-lg">
            Hotel Highway Ganpati
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            📍 NH-48, Near Power House,
            <br />
            Pootli, Kotputli, Rajasthan
          </p>

          <div className="mt-4 text-sm">

            <p>
              🕒 Hotel Open 24×7
            </p>

            <p className="mt-1">
              🍽 Restaurant Open 24×7
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}