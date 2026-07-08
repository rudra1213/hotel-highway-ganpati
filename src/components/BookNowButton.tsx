import { useState } from "react";
import { Phone } from "lucide-react";
import { BookingModal } from "./BookingModal";

type Props = {
  text?: string;
  className?: string;
};

export function BookNowButton({
  text = "Book Now",
  className = "",
}: Props) {

  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={className}
      >
        <Phone className="h-5 w-5" />
        {text}
      </button>
            <BookingModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}