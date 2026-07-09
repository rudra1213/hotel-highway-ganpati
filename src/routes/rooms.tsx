import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Wind, Users, BedDouble, Tv, Phone } from "lucide-react";
import { Layout } from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import room1 from "@/assets/images/roomac.webp";
import room2 from "@/assets/images/familydeluxroom.webp";
import reception from "@/assets/images/reception.webp";
import { FaWhatsapp } from "react-icons/fa";
import roomNonAc from "@/assets/images/roomnonac.webp";
import { BookNowButton } from "@/components/BookNowButton";


export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms — Hotel Highway Ganpati" },
      { name: "description", content: "Luxury AC rooms, family deluxe suites and value non-AC rooms at Hotel Highway Ganpati on NH-48, Kotputli." },
      { property: "og:image", content:room1 },
    ],
  }),
  component: Rooms,
});

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: {
    duration: 0.7,
    ease: [0.22, 1, 0.36, 1] as const,
  },
};

const rooms = [
  {
    title: "Luxury AC Room",
    price: "₹1000 / Night",
    image:room1,
    tag: "Best Seller",
    description:
      "Premium AC room with LED TV, attached bathroom, comfortable bedding and 24×7 room service.",
    features: [
      "Air Conditioner",
      "LED TV",
      "Attached Bathroom",
      "Room Service",
    ],
  },
  {
    title: "Family Deluxe Room",
    price: "₹1500 / Night",
    image: room2,
    tag: "Family Choice",
    description:
      "Spacious deluxe room perfect for families with modern interiors and extra comfort.",
    features: [
      "Extra Space",
      "King Size Bed",
      "LED TV",
      "Family Friendly",
    ],
  },
  {
  title: "Non AC Room",
  price: "₹800 / Night",
  image: roomNonAc,
  tag: "Budget",
  description:
    "Affordable, clean and comfortable rooms for travellers looking for the best value.",
  features: [
    "Ceiling Fan",
    "Attached Bathroom",
    "Comfortable Bed",
    "24×7 Service",
  ],
}
];

function Rooms() {
  return (
    <Layout>
      <PageHeader
        eyebrow="Accommodation"
        title="Rooms for every traveller"
        subtitle="From luxury AC suites to value non-AC rooms — clean, modern and always ready."
        image={room1}
      />

 <section className="py-24 bg-[#faf7f2]">

<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

<motion.div
initial={{opacity:0,y:30}}
whileInView={{opacity:1,y:0}}
viewport={{once:true}}
transition={{duration:.7}}
className="mb-16 text-center"
>

<div className="text-xs uppercase tracking-[0.4em] text-maroon">

Luxury Accommodation

</div>

<h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">

Choose Your Perfect Room

</h2>

<p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">

Whether you're travelling with family,
friends or on business,
our rooms are designed to provide comfort,
cleanliness and a peaceful stay.

</p>

</motion.div>

<div className="grid gap-10 lg:grid-cols-3">

{rooms.map((r,index)=>(

<motion.article

key={r.title}

initial={{
opacity:0,
y:40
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
delay:index*.12
}}

whileHover={{
y:-8
}}

className="group overflow-hidden rounded-[34px] bg-white shadow-xl transition-all duration-500 hover:shadow-2xl"

>

{/* IMAGE */}

<div className="relative h-80 overflow-hidden">

<img

src={r.image}

alt={r.title}

className="h-full w-full object-cover transition duration-700 group-hover:scale-110"

/>

<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/>

<span className="absolute left-6 top-6 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3D57A] px-5 py-2 text-sm font-bold text-black shadow-xl">

{r.tag}

</span>

<div className="absolute bottom-6 left-6">

<h3 className="font-display text-4xl font-bold text-white drop-shadow-lg">

{r.title}

</h3>

<div className="mt-3 inline-flex rounded-full bg-black/40 backdrop-blur-md px-5 py-2">

<span className="text-3xl font-bold text-gold">

{r.price}

</span>

</div>

</div>

</div>

{/* CONTENT */}

<div className="space-y-7 p-8">

<p className="text-[17px] leading-8 text-gray-600">

{r.description}

</p>

<div className="grid gap-3">

{r.features.map((feature)=>(

<div

key={feature}

className="flex items-center gap-3 rounded-xl border border-[#EFE5D2] bg-[#faf7f2] px-4 py-3 transition hover:border-gold hover:bg-white"

>

<div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 font-bold text-gold">

✓

</div>

<span className="font-medium text-gray-700">

{feature}

</span>

</div>

))}

</div>

<div className="grid grid-cols-2 gap-4">

<a

href="tel:+917413859293"

className="flex items-center justify-center gap-2 rounded-full bg-maroon py-3 font-semibold text-white transition hover:bg-maroon-deep"

>

<Phone className="h-5 w-5"/>

Call Now

</a>

<a

href="https://wa.me/917413859293"

target="_blank"

rel="noopener noreferrer"

className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-semibold text-white transition hover:bg-[#1EBE5D]"

>

<FaWhatsapp className="h-5 w-5"/>

WhatsApp

</a>

</div>

</div>

</motion.article>

))}

</div>

</div>

</section>
{/* ===========================================================
    WHY CHOOSE OUR ROOMS
=========================================================== */}

<section className="py-24 bg-white">

  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mx-auto max-w-3xl text-center"
    >

      <div className="text-xs uppercase tracking-[0.4em] text-maroon">

        WHY STAY WITH US

      </div>

      <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">

        Premium Comfort,
        <span className="text-gold"> Exceptional Hospitality</span>

      </h2>

      <p className="mt-6 text-lg leading-8 text-muted-foreground">

        Every room at Hotel Highway Ganpati is thoughtfully designed
        to provide a clean, relaxing and memorable stay for every guest.

      </p>

    </motion.div>

    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {[
        {
          icon: "🛏",
          title: "Luxury Bedding",
          desc: "Comfortable beds with fresh linen for a peaceful night's sleep.",
        },
        {
          icon: "❄",
          title: "Fully Air Conditioned",
          desc: "Modern AC rooms designed for maximum comfort.",
        },
        {
          icon: "🧹",
          title: "Daily Housekeeping",
          desc: "Rooms cleaned daily with high hygiene standards.",
        },
        {
          icon: "🍽",
          title: "Pure Veg Restaurant",
          desc: "Fresh and delicious vegetarian food available throughout the day.",
        },
        {
          icon: "🚗",
          title: "Large Parking",
          desc: "Ample parking space for cars, buses and family vehicles.",
        },
        {
          icon: "🛎",
          title: "24×7 Assistance",
          desc: "Friendly staff available whenever you need assistance.",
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
            scale: 1.02,
          }}
          className="rounded-[30px] border border-[#EFE5D2] bg-[#faf7f2] p-8 shadow-lg transition-all duration-300"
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

</section>
{/* ===========================================================
    ROOM COMPARISON
=========================================================== */}

<section className="py-24 bg-[#faf7f2]">

  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center max-w-3xl mx-auto"
    >

      <div className="text-xs uppercase tracking-[0.4em] text-maroon">

        ROOM COMPARISON

      </div>

      <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold">

        Choose The Perfect Stay

      </h2>

      <p className="mt-6 text-lg text-muted-foreground leading-8">

        Compare our rooms and choose the one that perfectly suits
        your comfort, family size and budget.

      </p>

    </motion.div>

    <div className="mt-16 overflow-hidden rounded-[32px] bg-white shadow-2xl">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[700px]">

          <thead className="bg-maroon text-white">

            <tr>

              <th className="px-8 py-5 text-left font-semibold">

                Features

              </th>

              <th className="px-8 py-5 text-center">

                Luxury AC

              </th>

              <th className="px-8 py-5 text-center">

                Family Deluxe

              </th>

              <th className="px-8 py-5 text-center">

                Non AC

              </th>

            </tr>

          </thead>

          <tbody>

            {[
              ["Price","₹1000","₹1500","₹800"],
              ["Air Conditioner","✔","✔","—"],
              ["LED TV","✔","✔","✔"],
              ["Attached Bathroom","✔","✔","✔"],
              ["Family Friendly","★★★★☆","★★★★★","★★★☆☆"],
              ["24×7 Service","✔","✔","✔"],
              ["Parking","✔","✔","✔"],
              ["Pure Veg Restaurant","✔","✔","✔"]
            ].map((row,index)=>(

              <tr
                key={index}
                className="border-b hover:bg-[#faf7f2]"
              >

                <td className="px-8 py-5 font-semibold">

                  {row[0]}

                </td>

                <td className="text-center">

                  {row[1]}

                </td>

                <td className="text-center">

                  {row[2]}

                </td>

                <td className="text-center">

                  {row[3]}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  </div>

</section>

{/* ===========================================================
    DIRECT BOOKING BENEFITS
=========================================================== */}

<section className="py-24 bg-white">

<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

<div className="rounded-[40px] bg-gradient-to-r from-maroon to-[#7B1113] p-12 text-white shadow-2xl">

<div className="grid gap-12 lg:grid-cols-2 items-center">

<div>

<p className="uppercase tracking-[0.35em] text-gold-soft">

BOOK DIRECT & SAVE

</p>

<h2 className="mt-5 font-display text-4xl md:text-5xl font-bold">

Reserve Your Room
Directly With Us

</h2>

<p className="mt-8 text-lg leading-8 text-white/90">

Book directly through phone or WhatsApp for the
fastest confirmation, best available price
and personalized assistance from our team.

</p>

<div className="mt-10 grid gap-4 sm:grid-cols-2">

<div className="rounded-2xl bg-white/10 p-5">

<h4 className="font-semibold">

✅ Best Price Guaranteed

</h4>

</div>

<div className="rounded-2xl bg-white/10 p-5">

<h4 className="font-semibold">

✅ Instant Confirmation

</h4>

</div>

<div className="rounded-2xl bg-white/10 p-5">

<h4 className="font-semibold">

✅ Free Parking

</h4>

</div>

<div className="rounded-2xl bg-white/10 p-5">

<h4 className="font-semibold">

✅ 24×7 Support

</h4>

</div>

</div>

</div>

<div className="flex flex-col gap-5">

<a
href="tel:+917413859293"
className="rounded-full bg-gold py-4 text-center text-lg font-bold text-black transition hover:scale-[1.02]"
>

📞 Call Now

</a>

<a
href="https://wa.me/917413859293"
target="_blank"
rel="noopener noreferrer"
className="rounded-full bg-[#25D366] py-4 text-center text-lg font-bold text-white transition hover:bg-[#1EBE5D]"
>

💬 WhatsApp Booking

</a>

</div>

</div>

</div>

</div>

</section>
{/* ===========================================================
    FREQUENTLY ASKED QUESTIONS
=========================================================== */}

<section className="py-24 bg-[#faf7f2]">

  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center"
    >

      <div className="text-xs uppercase tracking-[0.4em] text-maroon">
        Frequently Asked Questions
      </div>

      <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold">
        Everything You Need To Know
      </h2>

      <p className="mt-6 text-lg text-muted-foreground">
        Some of the most common questions asked by our guests.
      </p>

    </motion.div>

    <div className="mt-14 space-y-5">

      {[
        {
          q: "What are the check-in and check-out timings?",
          a: "Check-in starts from 12:00 PM and check-out is until 11:00 AM."
        },
        {
          q: "Is parking available?",
          a: "Yes. We provide spacious and secure parking for cars, buses and family vehicles."
        },
        {
          q: "Does the hotel have a restaurant?",
          a: "Yes. We serve fresh and delicious 100% Pure Vegetarian food."
        },
        {
          q: "Can I book directly through WhatsApp?",
          a: "Absolutely. You can book instantly through WhatsApp or by calling us."
        }
      ].map((faq, index) => (

        <motion.div
          key={index}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className="rounded-2xl bg-white p-7 shadow-lg border border-border"
        >

          <h3 className="text-xl font-semibold text-maroon">
            {faq.q}
          </h3>

          <p className="mt-3 leading-8 text-muted-foreground">
            {faq.a}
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
      className="overflow-hidden rounded-[40px] bg-gradient-to-r from-[#5E0F17] via-maroon to-[#8B1E28] px-8 py-16 text-center shadow-2xl md:px-16"
    >

      <p className="text-sm uppercase tracking-[0.35em] text-gold-soft">

        HOTEL HIGHWAY GANPATI

      </p>

      <h2 className="mt-6 font-display text-4xl font-bold text-white md:text-6xl">

        Ready For A Comfortable Stay?

      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/90">

        Whether you're travelling with family,
        friends or for business,
        we are ready to welcome you with premium rooms,
        delicious food and genuine hospitality.

      </p>

      <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

        <a
          href="tel:+917413859293"
          className="inline-flex items-center justify-center rounded-full bg-gold px-10 py-4 text-lg font-bold text-black transition hover:scale-105"
        >
          📞 Call Now
        </a>

        <a
          href="https://wa.me/917413859293"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-10 py-4 text-lg font-bold text-white transition hover:bg-[#1EBE5D]"
        >
          💬 WhatsApp Booking
        </a>

      </div>

    </motion.div>

  </div>

</section>
    </Layout>
  );
}