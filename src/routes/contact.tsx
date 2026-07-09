import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, User } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";

import reception from "@/assets/images/reception.webp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: "Contact — Hotel Highway Ganpati",
      },
      {
        name: "description",
        content:
          "Contact Hotel Highway Ganpati on NH-48, Kotputli for room bookings and restaurant enquiries.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Layout>
     <PageHeader
  eyebrow="Contact Hotel Highway Ganpati"
  title="We're Always Ready To Welcome You"
  subtitle="Whether you're planning your stay, booking a room, or looking for delicious vegetarian food, our team is available 24×7 to assist you."
  image={reception}
/>
{/* ===========================================================
    QUICK CONTACT
=========================================================== */}

<section className="relative -mt-10 z-20">

  <div className="mx-auto max-w-7xl px-4">

    <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">

      {[
        {
          icon: "📞",
          number: "+91 74138 59293",
          title: "Primary Booking",
        },
        {
          icon: "💬",
          number: "WhatsApp",
          title: "Instant Booking",
        },
        {
          icon: "📍",
          number: "NH-48",
          title: "Prime Location",
        },
        {
          icon: "🕒",
          number: "24×7",
          title: "Always Open",
        },
      ].map((item, index) => (

        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: index * 0.08,
          }}
          whileHover={{
            y: -6,
          }}
          className="rounded-[28px] border border-[#EFE5D2] bg-white p-8 text-center shadow-xl"
        >

          <div className="text-5xl">

            {item.icon}

          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-maroon">

            {item.number}

          </h3>

          <p className="mt-2 uppercase tracking-[0.18em] text-sm text-muted-foreground">

            {item.title}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

      <section className="py-20 md:py-28">
        <div className="mx-auto mb-16 max-w-3xl text-center">

  <p className="text-sm uppercase tracking-[0.35em] text-maroon">

    CONTACT INFORMATION

  </p>

  <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold">

    We're Just One Call Away

  </h2>

  <p className="mt-6 text-lg leading-8 text-muted-foreground">

    Whether you're travelling with family,
    planning a business stay,
    or stopping for a delicious meal,
    our team is always available to assist you.

  </p>

</div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="rounded-[36px] border border-[#EFE5D2] bg-white p-8 md:p-10 shadow-2xl"
          >

           <h2 className="font-display text-4xl font-bold">

Let's Plan Your Stay

</h2>

<p className="mt-5 text-lg leading-8 text-muted-foreground">

Whether you need a luxury room,
family accommodation,
restaurant reservations,
or directions,
our hospitality team is always available to help.

</p>

            <div className="mt-8 space-y-6">
              <Item
  icon={User}
  title="Primary Booking"
  value={
    <a
      href="tel:+917413859293"
      className="hover:text-maroon transition"
    >
      +91 74138 59293 (Ashish Kasana)
    </a>
  }
/>

<Item
  icon={User}
  title="Reception"
  value={
    <a
      href="tel:+918769218585"
      className="hover:text-maroon transition"
    >
      +91 87692 18585 (Malaram)
    </a>
  }
/>

<Item
  icon={Mail}
  title="Email"
  value={
    <a
      href="mailto:hotelhighwayganpati166@gmail.com"
      className="hover:text-maroon break-all transition"
    >
      hotelhighwayganpati166@gmail.com
    </a>
  }
/>

<Item
  icon={MapPin}
  title="Address"
  value="NH-48, Near Power House, Pootli, Kotputli, Rajasthan"
 />

<Item
  icon={Phone}
  title="Hotel Status"
  value="Open 24×7"
 />

</div>

<div className="mt-10 flex flex-wrap gap-4">

  <a
    href="tel:+917413859293"
    className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3 text-white font-semibold hover:bg-maroon-deep transition-all hover:scale-105"
  >
    <Phone className="h-5 w-5" />
    Call Ashish
  </a>

  <a
    href="https://wa.me/917413859293"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-3 text-white font-semibold hover:bg-[#1EBE5D] transition-all hover:scale-105"
  >
    <FaWhatsapp className="h-5 w-5" />
   WhatsApp Booking
  </a>

</div>
<div className="mt-10 rounded-[28px] bg-[#faf7f2] p-8">

  <h3 className="font-display text-2xl font-semibold">

    Why Guests Choose Us

  </h3>

  <div className="mt-6 grid gap-4 sm:grid-cols-2">

    {[
      "Luxury Rooms",
      "100% Pure Veg",
      "Large Parking",
      "Prime NH-48 Location",
      "24×7 Hospitality",
      "Family Friendly",
    ].map((item) => (

      <div
        key={item}
        className="flex items-center gap-3"
      >

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/20 text-gold font-bold">

          ✓

        </div>

        <span>{item}</span>

      </div>

    ))}

  </div>

</div>

</motion.div>

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: .6, delay: .1 }}
  className="overflow-hidden rounded-[36px] border border-[#EFE5D2] bg-white shadow-2xl"
>
  <div className="border-b border-[#EFE5D2] bg-[#faf7f2] px-8 py-6">

  <p className="text-sm uppercase tracking-[0.3em] text-maroon">

    FIND US

  </p>

  <h3 className="mt-3 font-display text-3xl font-bold">

    Visit Hotel Highway Ganpati

  </h3>

  <p className="mt-2 text-muted-foreground">

    Located directly on NH-48 near Power House,
    Pootli, Kotputli, Rajasthan.

  </p>

</div>

  <iframe
  title="Hotel Highway Ganpati Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.1665958978724!2d76.17055548072346!3d27.681245414824488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d41414c1ea283%3A0xacef2d649517c733!2sHotel%20O%20SHRI%20GANPATI%20HOTEL!5e0!3m2!1sen!2sin!4v1783429605108!5m2!1sen!2sin"
  width="100%"
  height="650"
  loading="lazy"
  referrerPolicy="strict-origin-when-cross-origin"
  className="h-full w-full"
/>
<div className="border-t border-[#EFE5D2] bg-white p-6">

  <a
    href="https://maps.google.com/?q=Hotel+Highway+Ganpati+Kotputli"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center justify-center rounded-full bg-maroon px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-maroon-deep hover:scale-105"
  >

    📍 Get Directions

  </a>

</div>

</motion.div>

</div>

</section>
{/* ===========================================================
    WHY STAY WITH US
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

        WHY HOTEL HIGHWAY GANPATI

      </p>

      <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">

        Comfort, Hospitality &
        <span className="text-gold"> Convenience</span>

      </h2>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">

        Every guest deserves a clean room, delicious food and genuine
        hospitality. Whether you're travelling with family, friends or on
        business, we're here to make your journey comfortable.

      </p>

    </motion.div>

    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {[
        {
          icon:"🛏",
          title:"Premium Rooms",
          desc:"Luxury AC, Family Deluxe and Budget Non-AC rooms."
        },
        {
          icon:"🍽",
          title:"Pure Vegetarian Restaurant",
          desc:"Fresh North Indian, South Indian, Chinese and snacks."
        },
        {
          icon:"🚗",
          title:"Large Parking",
          desc:"Safe parking for cars, buses and tourist vehicles."
        },
        {
          icon:"📍",
          title:"Prime NH-48 Location",
          desc:"Easy access for travellers on the Delhi–Jaipur highway."
        },
        {
          icon:"🕒",
          title:"24×7 Service",
          desc:"Our hospitality team is always available."
        },
        {
          icon:"❤️",
          title:"Family Friendly",
          desc:"Comfortable environment for families and tour groups."
        },
      ].map((item,index)=>(

        <motion.div
          key={item.title}
          initial={{opacity:0,y:30}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.6,delay:index*.08}}
          whileHover={{y:-8}}
          className="rounded-[30px] border border-[#EFE5D2] bg-white p-8 shadow-lg"
        >

          <div className="text-5xl">

            {item.icon}

          </div>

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

  {/* ===========================================================
    FREQUENTLY ASKED QUESTIONS
=========================================================== */}

<section className="py-24">

  <div className="mx-auto max-w-5xl px-4">

    <div className="text-center">

      <p className="text-sm uppercase tracking-[0.35em] text-maroon">

        FREQUENTLY ASKED QUESTIONS

      </p>

      <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold">

        Need More Information?

      </h2>

    </div>

    <div className="mt-16 space-y-6">

      {[
        {
          q:"What room types are available?",
          a:"We offer Luxury AC Rooms, Family Deluxe Rooms and Budget Non-AC Rooms."
        },
        {
          q:"Is the restaurant open all day?",
          a:"Yes. Our pure vegetarian restaurant serves guests throughout the day."
        },
        {
          q:"Do you have parking?",
          a:"Yes, we provide spacious parking for cars, buses and family vehicles."
        },
        {
          q:"Can I book through WhatsApp?",
          a:"Yes. Simply click the WhatsApp Booking button and our team will assist you."
        }

      ].map((faq)=>(

        <div
          key={faq.q}
          className="rounded-[24px] border border-[#EFE5D2] bg-white p-8 shadow-md"
        >

          <h3 className="font-display text-2xl font-semibold">

            {faq.q}

          </h3>

          <p className="mt-4 leading-8 text-muted-foreground">

            {faq.a}

          </p>

        </div>

      ))}

    </div>

  </div>

</section>

</section>
{/* ===========================================================
    FINAL CALL TO ACTION
=========================================================== */}

<section className="py-24">

  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="overflow-hidden rounded-[40px] bg-gradient-to-r from-[#5E0F17] via-maroon to-[#8B1E28] px-8 py-16 md:px-16 shadow-[0_25px_80px_rgba(0,0,0,.25)]"
    >

      <div className="mx-auto max-w-4xl text-center">

        <p className="text-sm uppercase tracking-[0.45em] text-gold">

          HOTEL HIGHWAY GANPATI

        </p>

        <h2 className="mt-6 font-display text-4xl font-bold text-white md:text-6xl">

          Ready To Experience
          <br />
          Premium Hospitality?

        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-white/90">

          Comfortable rooms, delicious pure vegetarian food,
          spacious parking and warm hospitality —
          everything you need for a relaxing stay on NH-48.

        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <a
            href="tel:+917413859293"
            className="inline-flex items-center justify-center rounded-full bg-gold px-10 py-4 text-lg font-bold text-black transition-all duration-300 hover:scale-105"
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/917413859293"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-10 py-4 text-lg font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5D]"
          >
            💬 WhatsApp Booking
          </a>

          <a
            href="https://maps.google.com/?q=Hotel+Highway+Ganpati+Kotputli"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border-2 border-white px-10 py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-white hover:text-maroon"
          >
            📍 Get Directions
          </a>

        </div>

      </div>

    </motion.div>

  </div>

</section>
    </Layout>
  );
}

function Item({
  icon: Icon,
  title,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">

      <div className="h-12 w-12 rounded-2xl bg-gold/15 flex items-center justify-center text-maroon shrink-0">

        <Icon className="h-5 w-5" />

      </div>

      <div className="min-w-0">

        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {title}
        </p>

        <div className="mt-1 text-base font-medium text-foreground leading-relaxed">
          {value}
        </div>

      </div>

    </div>
  );
}