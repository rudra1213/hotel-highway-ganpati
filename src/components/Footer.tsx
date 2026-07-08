import { Link } from "@tanstack/react-router";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronRight,
  ArrowUp,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "@/assets/images/logo.jpg";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-white">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">

          {/* Hotel Info */}

          <div>

            <div className="flex items-center gap-4">

              <img
                src={logo}
                alt="Hotel Highway Ganpati"
                className="h-16 w-16 rounded-full object-cover border-2 border-gold"
              />

              <div>

                <h2 className="font-display text-2xl font-bold text-white">
                  Hotel Highway Ganpati
                </h2>

                <p className="text-gold text-sm tracking-[0.25em] uppercase">
                  Premium Highway Stay
                </p>

              </div>

            </div>

            <p className="mt-6 leading-8 text-white/70">

              Experience comfortable accommodation, delicious
              vegetarian food, luxury AC rooms and genuine
              Rajasthani hospitality on NH-48.

            </p>

            <div className="flex gap-4 mt-8">

              <a
                href="https://wa.me/917413859293"
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 w-12 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition"
              >

                <FaWhatsapp className="text-2xl text-white" />

              </a>

              <a
                href="tel:+917413859293"
                className="h-12 w-12 rounded-full bg-maroon flex items-center justify-center hover:scale-110 transition"
              >

                <Phone className="h-5 w-5" />

              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="font-display text-2xl text-white mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {[
                ["/", "Home"],
                ["/about", "About Us"],
                ["/rooms", "Rooms"],
                ["/restaurant", "Restaurant"],
                ["/gallery", "Gallery"],
                ["/contact", "Contact"],
              ].map(([to, label]) => (

                <li key={to}>

                  <Link
                    to={to}
                    className="flex items-center gap-2 text-white/70 hover:text-gold transition"
                  >

                    <ChevronRight className="h-4 w-4" />

                    {label}

                  </Link>

                </li>

              ))}

            </ul>

          </div>
                    {/* Contact */}

          <div>

            <h3 className="font-display text-2xl text-white mb-6">
              Contact Us
            </h3>

            <div className="space-y-5 text-white/70">

              <div className="flex gap-3">

                <MapPin className="text-gold h-5 w-5 mt-1 shrink-0" />

                <span>
                  NH-48, Near Power House,
                  <br />
                  Pootli, Kotputli,
                  <br />
                  Rajasthan - 303108
                </span>

              </div>

              <div className="flex gap-3">

                <Phone className="text-gold h-5 w-5 shrink-0" />

                <a
                  href="tel:+917413859293"
                  className="hover:text-gold transition"
                >
                  +91 74138 59293
                  <br />
                  <span className="text-sm">Ashish Kasana</span>
                </a>

              </div>

              <div className="flex gap-3">

                <Phone className="text-gold h-5 w-5 shrink-0" />

                <a
                  href="tel:+918769218585"
                  className="hover:text-gold transition"
                >
                  +91 87692 18585
                  <br />
                  <span className="text-sm">Malaram</span>
                </a>

              </div>

              <div className="flex gap-3">

                <Mail className="text-gold h-5 w-5 shrink-0" />

                <a
                  href="mailto:hotelhighwayganpati166@gmail.com"
                  className="hover:text-gold break-all"
                >
                  hotelhighwayganpati166@gmail.com
                </a>

              </div>

            </div>

          </div>

          {/* Working Hours */}

          <div>

            <h3 className="font-display text-2xl text-white mb-6">
              Working Hours
            </h3>

            <div className="space-y-5 text-white/70">

              <div className="flex gap-3">

                <Clock className="text-gold h-5 w-5" />

                <div>

                  <p className="font-semibold text-white">
                    Hotel
                  </p>

                  <p>Open 24×7</p>

                </div>

              </div>

              <div className="flex gap-3">

                <Clock className="text-gold h-5 w-5" />

                <div>

                  <p className="font-semibold text-white">
                    Restaurant
                  </p>

                  <p>Open 24×7</p>

                </div>

              </div>

             <a
  href="https://www.google.com/maps/place/Ganpati+Hotel+%26+Restaurant/@27.6812182,76.1757063,17z"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex mt-5 rounded-full bg-gold px-6 py-3 font-semibold text-dark-gray transition hover:scale-105"
>
  View On Google Maps
</a>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer */}

      <div className="border-t border-white/10">

        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col lg:flex-row justify-between items-center gap-6">

          <div className="text-sm text-white/60 text-center lg:text-left">

            © {new Date().getFullYear()} Hotel Highway Ganpati.
            All Rights Reserved.

          </div>

          <div className="text-center">

            <p className="text-gold font-semibold">

              Designed &amp; Developed by RP Yadav

            </p>

            <p className="text-white/60 text-sm">

              Orbit Group

            </p>

            <a

              href="mailto:rudrayadavv137@gmail.com"

              className="text-gold text-sm hover:underline"

            >

              📧 rudrayadavv137@gmail.com

            </a>

          </div>

          <button

            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }

            className="h-12 w-12 rounded-full bg-maroon hover:bg-gold hover:text-dark-gray transition flex items-center justify-center"

          >

            <ArrowUp className="h-5 w-5" />

          </button>

        </div>

      </div>

    </footer>
  );
}