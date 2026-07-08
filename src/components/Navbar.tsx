import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/images/logo.jpg";
import { FaWhatsapp } from "react-icons/fa";
const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/rooms", label: "Rooms" },
  { to: "/restaurant", label: "Restaurant" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { location } = useRouterState();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const solid = scrolled || !isHome;

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-warm-white/90 backdrop-blur-lg border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <img
              src={logo}
              alt="Hotel Highway Ganpati"
              className="h-11 w-11 rounded-full object-cover ring-2 ring-gold shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div
                className={`font-display text-base md:text-lg font-bold truncate ${
                  solid ? "text-maroon" : "text-white drop-shadow"
                }`}
              >
                Hotel Highway Ganpati
              </div>
              <div
                className={`text-[10px] md:text-xs tracking-[0.2em] uppercase truncate ${
                  solid ? "text-muted-foreground" : "text-gold-soft"
                }`}
              >
                NH-48 · Kotputli
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = location.pathname === l.to;
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    solid
                      ? active
                        ? "text-maroon"
                        : "text-foreground/80 hover:text-maroon"
                      : active
                        ? "text-gold-soft"
                        : "text-white/90 hover:text-gold-soft"
                  }`}
                >
                  {l.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-px bg-gold"
                    />
                  )}
                </Link>
              );
            })}
          </div>

         <div className="flex items-center gap-2">

  <a
    href="https://wa.me/917413859293"
    target="_blank"
    rel="noopener noreferrer"
    className="hidden md:inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white hover:scale-110 transition"
  >
    <FaWhatsapp className="text-xl" />
  </a>

  <a
    href="tel:+917413859293"
    className="hidden sm:inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-deep transition"
  >
    <Phone className="h-4 w-4" />
    Call Now
  </a>

  <button
    onClick={() => setOpen((v) => !v)}
    className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full ${
      solid ? "text-foreground" : "text-white"
    }`}
    aria-label="Toggle menu"
  >
    {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
  </button>

</div>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-warm-white/95 backdrop-blur-lg border-t border-border"
          >
           <div className="px-4 py-4 flex flex-col">

  {links.map((l) => (
    <Link
      key={l.to}
      to={l.to}
      className="px-3 py-3 rounded-lg text-foreground hover:bg-secondary hover:text-maroon font-medium"
    >
      {l.label}
    </Link>
  ))}

  {/* WhatsApp Button */}

  <a
    href="https://wa.me/917413859293"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1EBE5D] transition"
  >
    <FaWhatsapp className="h-5 w-5" />
    WhatsApp Booking
  </a>

  {/* Call Button */}

  <a
    href="tel:+917413859293"
    className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-4 py-3 text-sm font-semibold text-white hover:bg-maroon-deep transition"
  >
    <Phone className="h-4 w-4" />
    Call Ashish - +91 74138 59293
  </a>

</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
