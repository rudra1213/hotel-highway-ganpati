import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import exterior from "@/assets/images/exterior.webp";
import room1 from "@/assets/images/roomac.webp";
import room2 from "@/assets/images/familydeluxroom.webp";
import reception from "@/assets/images/reception.webp";
import restaurant1 from "@/assets/images/restaurants.webp";
import restaurant2 from "@/assets/images/restaurants1.webp";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Hotel Highway Ganpati" },
      {
        name: "description",
        content:
          "Photos of Hotel Highway Ganpati: exterior, AC rooms, reception and multi-cuisine restaurant on NH-48, Kotputli.",
      },
      { property: "og:image", content: exterior },
    ],
  }),
  component: Gallery,
});

const galleryImages = [
  {
    src: exterior,
    label: "Hotel Exterior",
    category: "Exterior",
  },
  {
    src: reception,
    label: "Luxury Reception",
    category: "Reception",
  },
  {
    src: room1,
    label: "Luxury AC Room",
    category: "Rooms",
  },
  {
    src: room2,
    label: "Family Deluxe Room",
    category: "Rooms",
  },
  {
    src: restaurant1,
    label: "Restaurant Hall",
    category: "Restaurant",
  },
  {
    src: restaurant2,
    label: "Dining Area",
    category: "Restaurant",
  },
];

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");
  return (
    <Layout>
      <PageHeader
        eyebrow="Hotel Gallery"
        title="Experience Hotel Highway Ganpati"
        subtitle="Explore our luxury rooms, elegant reception, family restaurant and premium hospitality through real photographs."
        image={exterior}
      />
      {/* ===========================================================
      GALLERY STATS
=========================================================== */}

      <div className="mb-14 flex flex-wrap justify-center gap-4">
        {["All", "Rooms", "Restaurant", "Reception", "Exterior"].map(
          (item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                filter === item
                  ? "bg-maroon text-white shadow-xl"
                  : "bg-[#faf7f2] text-gray-700 hover:bg-maroon hover:text-white"
              }`}
            >
              {item}
            </button>
          )
        )}
      </div>
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <section className="relative -mt-10 z-20">
            <div className="mx-auto max-w-7xl px-4">
              <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    number: "Premium",
                    title: "Luxury Experience",
                  },
                  {
                    number: "Luxury",
                    title: "Premium Rooms",
                  },
                  {
                    number: "100%",
                    title: "Pure Veg Restaurant",
                  },
                  {
                    number: "NH-48",
                    title: "Prime Location",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    whileHover={{ y: -6 }}
                    className="rounded-[28px] border border-[#EFE5D2] bg-white p-8 text-center shadow-xl"
                  >
                    <h2 className="font-display text-4xl font-bold text-maroon">
                      {item.number}
                    </h2>

                    <p className="mt-3 uppercase tracking-[0.15em] text-sm text-muted-foreground">
                      {item.title}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {galleryImages
              .filter((img) => (filter === "All" ? true : img.category === filter))
              .map((im, i) => (
                <motion.figure
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: (i % 3) * 0.08,
                  }}
                  whileHover={{ y: -10 }}
                  className="group overflow-hidden rounded-[34px] border border-[#EFE5D2] bg-white shadow-xl transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,.18)]"
                >
                  {/* IMAGE */}
                  <div className="relative h-[320px] overflow-hidden">
                    <img
                      src={im.src}
                      alt={`Hotel Highway Ganpati - ${im.label}`}
                      onClick={() =>
                        setSelected(
                          galleryImages.findIndex((img) => img.src === im.src)
                        )
                      }
                      className="h-full w-full cursor-pointer object-cover transition duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition duration-500 group-hover:opacity-100" />

                    {/* Category Badge */}
                    <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-maroon backdrop-blur">
                      {im.category}
                    </div>

                    {/* View Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <button
                        onClick={() =>
                          setSelected(
                            galleryImages.findIndex(
                              (img) => img.src === im.src
                            )
                          )
                        }
                        className="rounded-full bg-white px-6 py-3 font-semibold text-maroon shadow-xl transition hover:scale-105"
                      >
                        View Photo
                      </button>
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-5 left-5">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {im.label}
                      </h3>

                      <p className="mt-1 text-sm text-white/80">
                        Hotel Highway Ganpati
                      </p>
                    </div>
                  </div>
                </motion.figure>
              ))}
          </div>
        </div>
      </section>
      {/* ===========================================================
    PREMIUM LIGHTBOX
=========================================================== */}

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              className="absolute top-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-3xl transition hover:bg-white hover:text-black"
            >
              ×
            </button>

            {/* Previous */}
            <button
              onClick={() =>
                setSelected(
                  selected === 0 ? galleryImages.length - 1 : selected - 1
                )
              }
              className="absolute left-6 md:left-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-3xl transition hover:bg-white hover:text-black"
            >
              ‹
            </button>

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <img
                src={galleryImages[selected].src}
                alt={galleryImages[selected].label}
                className="max-h-[88vh] max-w-[92vw] rounded-[32px] shadow-[0_25px_80px_rgba(0,0,0,.55)]"
              />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 rounded-b-[32px] bg-gradient-to-t from-black/90 via-black/60 to-transparent px-8 py-6">
                <p className="text-sm uppercase tracking-[0.3em] text-gold-soft">
                  HOTEL HIGHWAY GANPATI
                </p>

                <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                  {galleryImages[selected].label}
                </h3>

                <p className="mt-2 text-white/80">
                  Image {selected + 1} of {galleryImages.length}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={() =>
                setSelected(
                  selected === galleryImages.length - 1 ? 0 : selected + 1
                )
              }
              className="absolute right-6 md:right-10 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-3xl transition hover:bg-white hover:text-black"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ===========================================================
    WHY GUESTS LOVE US
=========================================================== */}

      <section className="py-24 bg-[#faf7f2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-sm uppercase tracking-[0.35em] text-maroon">
              WHY CHOOSE US
            </p>

            <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">
              Every Stay Creates
              <span className="text-gold"> Beautiful Memories</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              From comfortable rooms and delicious food to genuine
              hospitality, Hotel Highway Ganpati offers everything you need
              for a relaxing stay on NH-48.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: "🛏",
                title: "Luxury Rooms",
                desc: "Clean, spacious and comfortable accommodation.",
              },
              {
                icon: "🍽",
                title: "Pure Veg Restaurant",
                desc: "Fresh vegetarian meals served throughout the day.",
              },
              {
                icon: "🚗",
                title: "Large Parking",
                desc: "Safe parking for cars, buses and family vehicles.",
              },
              {
                icon: "❤️",
                title: "Warm Hospitality",
                desc: "Friendly staff dedicated to making your stay memorable.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="rounded-[30px] bg-white border border-[#EFE5D2] p-8 shadow-lg text-center"
              >
                <div className="text-5xl">{item.icon}</div>

                <h3 className="mt-6 font-display text-2xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===========================================================
    FINAL CTA
=========================================================== */}

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[40px] bg-gradient-to-r from-[#5E0F17] via-maroon to-[#8B1E28] px-10 py-16 shadow-2xl"
          >
            <div className="text-center">
              <p className="uppercase tracking-[0.4em] text-gold-soft">
                HOTEL HIGHWAY GANPATI
              </p>

              <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold text-white">
                Ready To Experience
                <br />
                Premium Hospitality?
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-white/90">
                Book your stay today and enjoy comfortable rooms, delicious
                food and genuine hospitality on the Delhi–Jaipur Highway.
              </p>

              <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">
                <a
                  href="tel:+917413859293"
                  className="rounded-full bg-gold px-10 py-4 text-lg font-bold text-black transition hover:scale-105"
                >
                  📞 Call Now
                </a>

                <a
                  href="https://wa.me/917413859293"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#25D366] px-10 py-4 text-lg font-bold text-white transition hover:bg-[#1EBE5D]"
                >
                  💬 WhatsApp Booking
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}