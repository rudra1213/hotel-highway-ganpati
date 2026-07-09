    import { createFileRoute } from "@tanstack/react-router";
          import { motion } from "framer-motion";
          import { FaWhatsapp } from "react-icons/fa";

          import { Layout } from "@/components/Layout";
          import { PageHeader } from "@/components/PageHeader";
          import { BookNowButton } from "@/components/BookNowButton";

          import reception from "@/assets/images/reception.webp";
          import exterior from "@/assets/images/exterior.webp";
          import restaurant1 from "@/assets/images/restaurants.webp";
          import room1 from "@/assets/images/roomac.webp";

          import {
            Heart,
            Users,
            Award,
            Sparkles,
            Phone,
            MapPin,
            ShieldCheck,
            UtensilsCrossed,
            ParkingSquare,
                     }
                      from "lucide-react";

          export const Route = createFileRoute("/about")({
            head: () => ({
              meta: [
                { title: "About — Hotel Highway Ganpati" },
                {
                  name: "description",
                  content:
                    "Learn about Hotel Highway Ganpati, a modern premium highway hotel on NH-48 near Kotputli offering warm hospitality since day one.",
                },
              ],
            }),
            component: About,
          });

          function About() {
            return (
              <Layout>
              <PageHeader
            eyebrow="Hotel Highway Ganpati"

            title="Experience Premium Highway Hospitality"

            subtitle="Located on NH-48 near Kotputli, Hotel Highway Ganpati offers luxury rooms, delicious pure vegetarian food, spacious parking and warm hospitality for every traveller."

            image={exterior}
          />
          {/* Hotel Statistics */}

          <section className="relative -mt-12 z-20">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
          {
          number:"24×7",
          label:"Reception"
          },

          {
          number:"100%",
          label:"Pure Veg"
          },

          {
          number:"4.8★",
          label:"Guest Rating"
          },

          {
          number:"Large",
          label:"Parking"
          }

          ].map((item,index)=>(

          <motion.div

          key={item.label}

          initial={{
          opacity:0,
          y:30
          }}

          whileInView={{
          opacity:1,
          y:0
          }}

          viewport={{
          once:true
          }}

          transition={{
          duration:.6,
          delay:index*.08
          }}

          className="rounded-3xl bg-white shadow-xl border border-border p-8 text-center"

          >

          <h3 className="font-display text-5xl font-bold text-maroon">

          {item.number}

          </h3>

          <p className="mt-3 uppercase tracking-[0.2em] text-xs text-muted-foreground">

          {item.label}

          </p>

          </motion.div>

          ))}

          </div>

          </div>

          </section>
              <section className="py-24 md:py-32 bg-white">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

              <div className="grid gap-16 lg:grid-cols-2 items-center">

                {/* Left Image */}

                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >

                  <img
                    src={reception}
                    alt="Hotel Reception"
                    className="rounded-[36px] shadow-2xl object-cover h-[650px] w-full"
                  />

                  <div className="absolute -bottom-8 -right-8 hidden md:block rounded-3xl bg-maroon p-8 shadow-2xl">

                    <h3 className="font-display text-5xl font-bold text-gold">

                      24×7

                    </h3>

                    <p className="mt-2 text-white">

                      Reception & Restaurant

                    </p>

                  </div>

                </motion.div>

                {/* Right Content */}

                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >

                  <div className="text-xs uppercase tracking-[0.35em] text-maroon">

                    ABOUT HOTEL HIGHWAY GANPATI

                  </div>

                  <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold leading-tight">

                    Designed For Every
                    <span className="text-gold">

                      {" "}Highway Traveller

                    </span>

                  </h2>

                  <p className="mt-8 text-lg leading-9 text-muted-foreground">

                    Located on NH-48 near Kotputli,
                    Hotel Highway Ganpati is a premium destination
                    for families,
                    business travellers,
                    tourists and highway commuters.

                    We combine modern comfort with traditional
                    Indian hospitality to ensure every guest
                    enjoys a relaxing and memorable stay.

                  </p>

                  <p className="mt-6 text-lg leading-9 text-muted-foreground">

                    From luxurious AC rooms and spacious family
                    accommodations to delicious 100% pure vegetarian
                    cuisine and ample parking,
                    everything is thoughtfully designed
                    for your comfort.

                  </p>

                  {/* Highlights */}

                  <div className="mt-10 grid gap-5 sm:grid-cols-2">

                    {[
                      "Luxury AC Rooms",
                      "Family Deluxe Rooms",
                      "100% Pure Veg Restaurant",
                      "Large Parking Space",
                      "Safe & Clean Environment",
                      "24×7 Hospitality",
                    ].map((item) => (

                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-2xl bg-secondary/40 p-4"
                      >

                        <ShieldCheck className="h-5 w-5 text-maroon" />

                        <span className="font-medium">

                          {item}

                        </span>

                      </div>

                    ))}

                  </div>

                  {/* CTA Buttons */}

                  <div className="mt-12 flex flex-wrap gap-4">

                    <BookNowButton
                      text="Book Your Stay"
                      className="rounded-full bg-maroon px-8 py-4 text-white hover:bg-maroon-deep"
                    />

                    <a
                      href="https://wa.me/917413859293"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-white font-semibold hover:bg-[#1EBE5D] transition"
                    >

                      <FaWhatsapp className="h-5 w-5"/>

                      WhatsApp

                    </a>

                  </div>

                </motion.div>

              </div>

            </div>

          </section>

                {/* ===========================================================
              WHY CHOOSE HOTEL HIGHWAY GANPATI
          =========================================================== */}

          <section className="py-24 bg-[#faf7f2]">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <motion.div
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.7}}
          className="mx-auto max-w-3xl text-center"
          >

          <div className="text-xs uppercase tracking-[0.4em] text-maroon">

          WHY CHOOSE US

          </div>

          <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">

          Experience The Difference

          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">

          Every detail at Hotel Highway Ganpati is thoughtfully designed
          to provide comfort, convenience and genuine hospitality
          for families, tourists and highway travellers.

          </p>

          </motion.div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {[

          {
          icon:Heart,
          title:"Warm Hospitality",
          desc:"Friendly staff with quick service and personalized guest care."
          },

          {
          icon:Sparkles,
          title:"Luxury Clean Rooms",
          desc:"Well-maintained AC and Family Deluxe rooms cleaned daily."
          },

          {
          icon:Users,
          title:"Family Friendly",
          desc:"Comfortable environment for families, tourists and business travellers."
          },

          {
          icon:Award,
          title:"Trusted Highway Hotel",
          desc:"Preferred stop for travellers on Delhi–Jaipur NH-48."
          },

          {
          icon:UtensilsCrossed,
          title:"100% Pure Veg",
          desc:"Fresh North Indian, South Indian and Chinese cuisine."
          },

          {
          icon:ParkingSquare,
          title:"Large Parking",
          desc:"Spacious parking available for cars, buses and tourist vehicles."
          }

          ].map((item,index)=>(

          <motion.div

          key={item.title}

          initial={{
          opacity:0,
          y:30
          }}

          whileInView={{
          opacity:1,
          y:0
          }}

          viewport={{
          once:true
          }}

          transition={{
          duration:.6,
          delay:index*.08
          }}

          whileHover={{
          y:-8,
          scale:1.02
          }}

          className="rounded-[30px] bg-white p-8 shadow-xl border border-border"

          >

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-maroon text-white">

          <item.icon className="h-8 w-8"/>

          </div>

          <h3 className="mt-7 text-2xl font-semibold">

          {item.title}

          </h3>

          <p className="mt-5 leading-8 text-muted-foreground">

          {item.desc}

          </p>

          </motion.div>

          ))}

          </div>

          </div>

          </section>

          {/* ===========================================================
              MISSION & VISION
          =========================================================== */}

          <section className="py-24 bg-white">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-10 lg:grid-cols-2">

          <motion.div

          initial={{
          opacity:0,
          x:-40
          }}

          whileInView={{
          opacity:1,
          x:0
          }}

          viewport={{
          once:true
          }}

          transition={{
          duration:.7
          }}

          className="rounded-[36px] bg-maroon p-10 text-white shadow-2xl"

          >

          <h3 className="font-display text-4xl font-bold">

          Our Mission

          </h3>

          <p className="mt-8 text-lg leading-9 text-white/90">

          To provide every traveller with a clean,
          comfortable and memorable stay while offering
          excellent hospitality, delicious vegetarian cuisine
          and premium facilities at affordable prices.

          </p>

          </motion.div>

          <motion.div

          initial={{
          opacity:0,
          x:40
          }}

          whileInView={{
          opacity:1,
          x:0
          }}

          viewport={{
          once:true
          }}

          transition={{
          duration:.7
          }}

          className="rounded-[36px] bg-gold p-10 text-black shadow-2xl"

          >

          <h3 className="font-display text-4xl font-bold">

          Our Vision

          </h3>

          <p className="mt-8 text-lg leading-9">

          To become one of Rajasthan's most trusted
          premium highway hotels by continuously
          improving guest experience,
          comfort,
          cleanliness and hospitality.

          </p>

          </motion.div>

          </div>

          </div>

          </section>

          {/* ===========================================================
    HOTEL GALLERY STRIP
=========================================================== */}

<section className="py-20 bg-white">

<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{duration:.7}}
className="text-center"
>

<div className="text-xs uppercase tracking-[0.4em] text-maroon">

HOTEL GLIMPSE

</div>

<h2 className="mt-5 font-display text-4xl md:text-5xl font-bold">

Explore Our Hotel

</h2>

<p className="mt-5 max-w-3xl mx-auto text-lg text-muted-foreground">

Take a quick look at our luxurious rooms,
elegant reception,
pure vegetarian restaurant
and premium hospitality.

</p>

</motion.div>

<div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

{[
{ src: exterior, label: "Hotel Exterior" },
{ src: reception, label: "Reception" },
{ src: room1, label: "Luxury AC Room" },
{ src: restaurant1, label: "Restaurant" },
].map((img,index)=>(

<motion.div

key={index}

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:.6,
delay:index*.08
}}

whileHover={{
scale:1.04
}}

className="overflow-hidden rounded-[28px] shadow-xl"

>

<img

src={img.src}

alt={img.label}

className="h-72 w-full object-cover transition duration-700 hover:scale-110"

/>

</motion.div>

))}

</div>

</div>

</section>
{/* ===========================================================
    LOCATION & CONTACT
=========================================================== */}

<section className="py-24 bg-[#faf7f2]">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <div className="text-center max-w-3xl mx-auto">
      <p className="text-xs uppercase tracking-[0.4em] text-maroon">
        VISIT US
      </p>

      <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">
        Visit Hotel Highway Ganpati
      </h2>

      <p className="mt-6 text-lg text-muted-foreground">
        Located on NH-48 near Kotputli, Rajasthan, our hotel offers
        comfortable accommodation, delicious vegetarian food and premium
        hospitality for every traveller.
      </p>
    </div>

    <div className="mt-16 grid gap-10 lg:grid-cols-2">

      {/* LEFT */}

      <div className="space-y-8">

        <div className="rounded-3xl bg-white p-8 shadow-xl">

          <div className="flex items-center gap-4">

            <div className="h-14 w-14 rounded-2xl bg-maroon text-white flex items-center justify-center">
              <MapPin className="h-7 w-7"/>
            </div>

            <div>
              <h3 className="text-xl font-semibold">
                Address
              </h3>

              <p className="mt-2 text-muted-foreground leading-7">
                NH-48, Near Power House,
                Pootli,
                Kotputli,
                Rajasthan
              </p>
            </div>

          </div>

        </div>

        <div className="rounded-3xl bg-white p-8 shadow-xl">

          <div className="flex items-center gap-4">

            <div className="h-14 w-14 rounded-2xl bg-maroon text-white flex items-center justify-center">
              <Phone className="h-7 w-7"/>
            </div>

            <div>

              <h3 className="text-xl font-semibold">
                Booking Contact
              </h3>

              <p className="mt-2">
                +91 74138 59293
              </p>

              <p>
                +91 87692 18585
              </p>

            </div>

          </div>

        </div>

        <div className="flex flex-wrap gap-4">

          <BookNowButton
            text="Book Your Stay"
            className="rounded-full bg-maroon px-8 py-4 text-white"
          />

          <a
            href="https://wa.me/917413859293"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-white font-semibold"
          >
            <FaWhatsapp className="h-5 w-5"/>
            WhatsApp
          </a>

        </div>

      </div>

      {/* RIGHT */}

      <div className="overflow-hidden rounded-[36px] shadow-2xl">

        <iframe
          title="Hotel Highway Ganpati"
          src="https://www.google.com/maps?q=Hotel%20O%20SHRI%20GANPATI%20HOTEL%20Kotputli&output=embed"
          width="100%"
          height="520"
          loading="lazy"
          style={{ border: 0 }}
        />

      </div>

    </div>

  </div>

</section>

</Layout>
);
}