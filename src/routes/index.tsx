      import { createFileRoute, Link } from "@tanstack/react-router";
      import { motion, AnimatePresence } from "framer-motion";
      import { useEffect, useState } from "react";
      import { FaWhatsapp } from "react-icons/fa";

      import { Layout } from "@/components/Layout";
      import { BookNowButton } from "@/components/BookNowButton";

      import logo from "@/assets/images/logo.jpg";
      import exterior from "@/assets/images/exterior.jpg";
      import exterior1 from "@/assets/images/exterior1.jpg";
      import restaurant1 from "@/assets/images/restaurants.jpg";
      import room1 from "@/assets/images/roomac.jpg";
      import room2 from "@/assets/images/familydeluxroom.jpg";
      import roomNonAc from "@/assets/images/roomnonac.jpg";
      import restaurant2 from "@/assets/images/restaurants1.jpg";
      import reception from "@/assets/images/reception.jpg";

      import {
        Phone,
        ArrowRight,
        MapPin,
        Snowflake,
        Utensils,
        ParkingSquare,
        ShieldCheck,
        Wifi,
        Clock,
        Star,
        Wind,
        Car,
        MapPinned,
        Clock3,
        UtensilsCrossed,
      } from "lucide-react";

      export const Route = createFileRoute("/")({
        component: Home,
      });

      const fadeUp = {
        initial: { opacity: 0, y: 35 },
        whileInView: { opacity: 1, y: 0 },
        viewport: {
          once: true,
          margin: "-120px",
        },
        transition: {
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

      function Home() {
        return (
          <Layout transparentNav>

            <Hero />

            <QuickInfo />

            <Intro />

            <Rooms />

            <Restaurant />

            <Amenities />

            <Gallery />

            <Testimonials />

            <MapSection />

          </Layout>
        );
      }
      const heroImages = [
        exterior,
        exterior1,
        room1,
        restaurant1,
      ];

      function Hero() {

        const [currentImage, setCurrentImage] = useState(0);

        useEffect(() => {

          const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
          }, 6000);

          return () => clearInterval(timer);

        }, []);

        return (

      <section className="relative min-h-screen overflow-hidden">

      {/* Background Slider */}

      <AnimatePresence mode="wait">

      <motion.img

      key={currentImage}

      src={heroImages[currentImage]}

      alt="Hotel Highway Ganpati"

      className="absolute inset-0 h-full w-full object-cover"

      initial={{
      opacity:0,
      scale:1.08
      }}

      animate={{
      opacity:1,
      scale:1
      }}

      exit={{
      opacity:0,
      scale:1.04
      }}

      transition={{
      duration:1.6
      }}

      />

      </AnimatePresence>

      {/* Luxury Overlay */}

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black/65"/>

      <div className="relative z-20 flex min-h-screen items-center">

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">

      <div className="grid lg:grid-cols-2 gap-14 items-center">

      {/* LEFT */}

      <motion.div {...fadeUp}>

      <div className="inline-flex rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2 text-xs uppercase tracking-[0.35em] text-gold-soft">

      Premium Highway Hotel

      </div>

      <h1 className="mt-8 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-white">

      Luxury Stay

      <br/>

      <span className="text-gold">

      On NH-48

      </span>

      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-white/90">

      Experience comfortable AC rooms, delicious vegetarian food,
      large parking space and genuine Rajasthani hospitality
      at Hotel Highway Ganpati.

      </p>

      <div className="mt-10 flex flex-wrap gap-4">

      <a
      href="tel:+917413859293"
      className="rounded-full bg-maroon hover:bg-maroon-deep transition-all px-8 py-4 font-semibold text-white shadow-xl">

      📞 Call Now

      </a>

      <a

      href="https://wa.me/917413859293"

      target="_blank"

      className="rounded-full bg-[#25D366] hover:bg-[#1EBE5D] transition-all px-8 py-4 font-semibold text-white shadow-xl"

      >

      WhatsApp Booking

      </a>

      </div>

      <div className="mt-12 grid grid-cols-3 gap-6">

      <div>

      <div className="text-5xl font-bold text-gold">

      24×7

      </div>

      <p className="text-white/70">

      Open

      </p>

      </div>

      <div>

      <div className="text-5xl font-bold text-gold">

      100%

      </div>

      <p className="text-white/70">

      Pure Veg

      </p>

      </div>

      <div>

      <div className="text-5xl font-bold text-gold">

      4.8★

      </div>

      <p className="text-white/70">

      Google Rating

      </p>

      </div>

      </div>

      </motion.div>
                {/* RIGHT SIDE GLASS CARD */}

                <motion.div
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.25 }}
                  className="hidden lg:flex justify-end"
                >
            <div className="w-full max-w-md rounded-[36px] border border-gold/40 bg-gradient-to-b from-black/10 to-black/30 p-8 shadow-[0_25px_80px_rgba(0,0,0,0.45)]"> 

                    <div className="text-center">

                      <p className="text-xs tracking-[0.35em] uppercase text-gold-soft">
                      Premium Rooms
                      </p>

                    <h3 className="mt-4 font-display text-5xl font-bold leading-tight">

        <span className="text-white">
          Hotel Highway
        </span>

        <br />

        <span className="text-gold">
          Ganpati
        </span>

      </h3>
      <div className="mx-auto mt-6 h-[2px] w-36 bg-gradient-to-r from-transparent via-gold to-transparent" />

                    </div>

                    <div className="mt-10 space-y-5">

                      <div className="flex items-center justify-between border-b border-gold/20 pb-4">

                        <span className="text-lg text-white">
                          Luxury AC Room
                        </span>

                        <span className="text-2xl font-bold text-gold">
                          ₹1000
                        </span>

                      </div>

                      <div className="flex items-center justify-between border-b border-gold/20 pb-4">

                        <span className="text-lg text-white">
                          Family Deluxe Room
                        </span>

                        <span className="text-2xl font-bold text-gold">
                          ₹1500
                        </span>

                      </div>

                      <div className="flex items-center justify-between">

                        <span className="text-lg text-white">
                          Non AC Room
                        </span>

                        <span className="text-2xl font-bold text-gold">
                          ₹800
                        </span>

                      </div>

                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-4">

                      <a
                        href="tel:+917413859293"
                        className="rounded-full bg-gold py-4 text-center text-lg font-bold text-black transition hover:scale-[1.03]"
                      >
                        Call Now
                      </a>

                      <a
                        href="https://wa.me/917413859293"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[#25D366] py-4 text-center text-lg font-bold text-white transition hover:scale-[1.03]"
                      >
                      Book Now
                      </a>

                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-5 text-center">

                      <div>

                        <div className="text-4xl font-bold text-gold">
                          24×7
                        </div>

                        <p className="mt-2 text-sm text-white/90 ">
                          Service
                        </p>

                      </div>

                      <div>

                        <div className="text-4xl font-bold text-gold">
                          100%
                        </div>

                        <p className="mt-2 text-sm text-white/90">
                          Pure Veg
                        </p>

                      </div>

                      <div>

                        <div className="text-4xl font-bold text-gold">
                          ★4.8
                        </div>

                        <p className="mt-2 text-sm text-white/90">
                          Rating
                        </p>

                      </div>

                    </div>

                  </div>
                  
                </motion.div>

              </div>

            </div>

          </div>

          {/* Slider Indicators */}

          <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 gap-3">

            {heroImages.map((_, index) => (

              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`transition-all duration-500 rounded-full ${
                  currentImage === index
                    ? "w-12 h-3 bg-gold"
                    : "w-3 h-3 bg-white/60 hover:bg-white"
                }`}
              />

            ))}

          </div>

        </section>

      );

      }

      /* ===========================================================
        QUICK INFO
      =========================================================== */

      function QuickInfo() {
        const items = [
          {
            icon: <Snowflake className="h-7 w-7" />,
            title: "Luxury AC Rooms",
            subtitle: "Comfortable Stay",
          },
          {
            icon: <UtensilsCrossed className="h-7 w-7" />,
            title: "100% Pure Veg",
            subtitle: "Multi Cuisine",
          },
          {
            icon: <ParkingSquare className="h-7 w-7" />,
            title: "Large Parking",
            subtitle: "Cars & Buses",
          },
          {
            icon: <Clock3 className="h-7 w-7" />,
            title: "Open 24×7",
            subtitle: "Hotel & Restaurant",
          },
        ];

        return (
          <section className="relative -mt-14 z-30 hidden lg:block">
            <div className="mx-auto max-w-7xl px-6">
              <div className="grid grid-cols-4 gap-6">

                {items.map((item) => (

                  <motion.div
                    key={item.title}
                    whileHover={{
                      y: -8,
                      scale: 1.03,
                    }}
                    transition={{ duration: 0.3 }}
                    className="rounded-3xl bg-white shadow-2xl border border-gray-100 p-7"
                  >

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon text-white">

                      {item.icon}

                    </div>

                    <h3 className="mt-6 text-xl font-semibold">

                      {item.title}

                    </h3>

                    <p className="mt-2 text-muted-foreground">

                      {item.subtitle}

                    </p>

                  </motion.div>

                ))}

              </div>
            </div>
          </section>
        );
      }

      /* ===========================================================
        INTRO
      =========================================================== */

      function Intro() {
        return (
          <section className="py-20 md:py-24 bg-white">

            <div className="mx-auto max-w-5xl px-6 text-center">

              <motion.div
                {...fadeUp}
                className="text-xs tracking-[0.45em] uppercase text-maroon"
              >
                Welcome To Highway Ganpati
              </motion.div>

              <motion.h2
                {...fadeUp}
                transition={{
                  ...fadeUp.transition,
                  delay: 0.1,
                }}
                className="mt-6 font-display text-5xl md:text-6xl font-bold leading-tight"
              >

                Experience

                <span className="text-gold">

                  {" "}Premium Comfort

                </span>

                <br />

                on NH-48

              </motion.h2>

              <motion.p
                {...fadeUp}
                transition={{
                  ...fadeUp.transition,
                  delay: 0.2,
                }}
                className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-muted-foreground"
              >

                Whether you're travelling with family,
                on business or taking a break during
                your highway journey,
                Hotel Highway Ganpati offers clean rooms,
                delicious vegetarian food,
                secure parking and genuine hospitality —
                all at affordable prices.

              </motion.p>

            </div>

          </section>
        );
      }

      /* ===========================================================
        ROOMS
      =========================================================== */

      function Rooms() {

        const rooms = [

          {
            title: "Luxury AC Room",
            image: room1,
            price: "₹1000",
            desc: "Modern AC rooms with LED TV, attached washroom and comfortable bedding.",
          },

          {
            title: "Family Deluxe Room",
            image: room2,
            price: "₹1500",
            desc: "Perfect for families with spacious interiors and premium facilities.",
          },

          {
            title: "Budget Non AC Room",
            image: roomNonAc,
            price: "₹800",
            desc: "Affordable rooms for travellers looking for comfort at the best price.",
          },

        ];

        return (

          <section className="py-24 bg-[#faf7f2]">

            <div className="mx-auto max-w-7xl px-6">

              <motion.div
                {...fadeUp}
                className="text-center"
              >

                <div className="text-xs uppercase tracking-[0.4em] text-maroon">

                  Accommodation

                </div>

                <h2 className="mt-5 font-display text-5xl font-bold">

                  Choose Your Perfect Stay

                </h2>

              </motion.div>

              <div className="mt-16 grid gap-8 lg:grid-cols-3">

                {rooms.map((room) => (

                  <motion.div
                    key={room.title}
                    whileHover={{
                      y: -10,
                    }}
                    className="overflow-hidden rounded-3xl bg-white shadow-xl"
                  >

                    <img
                      src={room.image}
                      alt={room.title}
                      className="h-72 w-full object-cover"
                    />

                    <div className="p-8">

                      <div className="flex items-center justify-between">

                        <h3 className="text-2xl font-semibold">

                          {room.title}

                        </h3>

                        <span className="text-2xl font-bold text-gold">

                          {room.price}

                        </span>

                      </div>

                      <p className="mt-5 leading-8 text-muted-foreground">

                        {room.desc}

                      </p>

                      <div className="mt-8">

                        <BookNowButton
                          text="Book Room"
                          className="w-full rounded-full bg-maroon py-3 text-white hover:bg-maroon-deep"
                        />

                      </div>

                    </div>

                  </motion.div>

                ))}

              </div>

            </div>

          </section>

        );

      }
      /* ===========================================================
        RESTAURANT
      =========================================================== */

      function Restaurant() {
        return (
          <section className="py-24 bg-white">
            <div className="mx-auto max-w-7xl px-6">

              <div className="grid lg:grid-cols-2 gap-16 items-center">

                {/* Image */}

                <motion.div
                  {...fadeUp}
                  className="relative overflow-hidden rounded-[36px]"
                >
                  <img
                    src={restaurant2}
                    alt="Restaurant"
                    className="w-full h-[600px] object-cover rounded-[36px] transition duration-700 hover:scale-105"
                  />

                  <div className="absolute bottom-8 left-8 rounded-3xl bg-white/95 backdrop-blur-md p-6 shadow-2xl">

                    <p className="text-xs tracking-[0.35em] uppercase text-maroon">
                      Restaurant
                    </p>

                    <h3 className="mt-2 text-3xl font-display font-bold">
                      100% Pure Veg
                    </h3>

                  </div>

                </motion.div>

                {/* Content */}

                <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: .1 }}>

                  <div className="text-xs uppercase tracking-[0.35em] text-maroon">
                    Dining Experience
                  </div>

                  <h2 className="mt-6 font-display text-5xl font-bold leading-tight">

                    Delicious Food
                    <br />
                    Every Time You Stop

                  </h2>

                  <p className="mt-8 text-lg leading-9 text-muted-foreground">

                    Freshly prepared North Indian, South Indian,
                    Chinese and Snacks.

                    Hygienic kitchen,
                    family dining,
                    quick service and authentic taste.

                  </p>

                  <div className="mt-10 grid grid-cols-2 gap-5">

                    {[
                      "100% Pure Veg",
                      "Family Dining",
                      "Fresh Food",
                      "24×7 Service",
                    ].map((item) => (

                      <div
                        key={item}
                        className="rounded-2xl border bg-secondary/30 p-5 text-center font-semibold"
                      >
                        {item}
                      </div>

                    ))}

                  </div>

                  <div className="mt-10">

                    <Link
                      to="/restaurant"
                      className="inline-flex items-center gap-3 rounded-full bg-maroon px-8 py-4 text-white font-semibold hover:bg-maroon-deep transition"
                    >
                      Explore Restaurant

                      <ArrowRight className="h-5 w-5"/>

                    </Link>

                  </div>

                </motion.div>

              </div>

            </div>
          </section>
        );
      }

      /* ===========================================================
      WHY CHOOSE US
      =========================================================== */

      function Amenities() {

      const features=[

      {
      icon:Snowflake,
      title:"Luxury AC Rooms",
      desc:"Modern clean and spacious rooms."
      },

      {
      icon:UtensilsCrossed,
      title:"Pure Veg Restaurant",
      desc:"Fresh delicious meals everyday."
      },

      {
      icon:ParkingSquare,
      title:"Large Parking",
      desc:"Safe parking for cars and buses."
      },

      {
      icon:ShieldCheck,
      title:"Clean & Safe",
      desc:"Daily sanitized rooms."
      },

      {
      icon:Wifi,
      title:"Free WiFi",
      desc:"Stay connected during your visit."
      },

      {
      icon:Clock,
      title:"24×7 Service",
      desc:"Reception and restaurant available."
      }

      ];

      return(

      <section className="py-24 bg-[#faf7f2]">

      <div className="mx-auto max-w-7xl px-6">

      <div className="text-center">

      <div className="text-xs tracking-[0.4em] uppercase text-maroon">

      WHY CHOOSE US

      </div>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Everything You Need
      Under One Roof

      </h2>

      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {features.map((item,index)=>(

      <motion.div

      key={item.title}

      {...fadeUp}

      transition={{
      ...fadeUp.transition,
      delay:index*.08
      }}

      whileHover={{
      y:-8
      }}

      className="rounded-3xl bg-white p-8 shadow-xl"

      >

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-maroon text-white">

      <item.icon className="h-8 w-8"/>

      </div>

      <h3 className="mt-7 text-2xl font-semibold">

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

      );

      }

      /* ===========================================================
        GALLERY PREVIEW
      =========================================================== */

      function Gallery() {

      const gallery=[

      exterior,

      reception,

      room1,

      room2,

      restaurant1,

      restaurant2,

      exterior1,

      ];

      return(

      <section className="py-24 bg-white">

      <div className="mx-auto max-w-7xl px-6">

      <div className="text-center">

      <div className="text-xs uppercase tracking-[0.4em] text-maroon">

      Gallery

      </div>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Discover Hotel Highway Ganpati

      </h2>

      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      {gallery.map((img,index)=>(

      <motion.div

      key={index}

      whileHover={{
      scale:1.03
      }}

      className="overflow-hidden rounded-3xl shadow-xl"

      >

      <img

      src={img}

      className="h-72 w-full object-cover transition duration-700 hover:scale-110"

      />

      </motion.div>

      ))}

      </div>

      <div className="mt-14 text-center">

      <Link

      to="/gallery"

      className="inline-flex rounded-full bg-maroon px-8 py-4 text-white font-semibold hover:bg-maroon-deep transition"

      >

      View Complete Gallery

      </Link>

      </div>

      </div>

      </section>

      );

      }
      /* ===========================================================
        TESTIMONIALS
      =========================================================== */

      function Testimonials() {
        const reviews = [
          {
            name: "Rahul Sharma",
            city: "Jaipur",
            review:
              "Excellent stay. Clean rooms, delicious food and very polite staff. Perfect highway hotel.",
          },
          {
            name: "Anjali Verma",
            city: "Delhi",
            review:
              "Family Deluxe Room was spacious and comfortable. Restaurant food was fresh and tasty.",
          },
          {
            name: "Amit Singh",
            city: "Gurugram",
            review:
              "Best stop on NH-48. Quick service, secure parking and great hospitality.",
          },
        ];

        return (
          <section className="py-24 bg-secondary/20">
            <div className="mx-auto max-w-7xl px-6">

              <div className="text-center">

                <div className="text-xs uppercase tracking-[0.4em] text-maroon">
                  Guest Reviews
                </div>

                <h2 className="mt-5 font-display text-5xl font-bold">
                  What Our Guests Say
                </h2>

              </div>

              <div className="mt-16 grid gap-8 lg:grid-cols-3">

                {reviews.map((review, index) => (

                  <motion.div
                    key={review.name}
                    {...fadeUp}
                    transition={{
                      ...fadeUp.transition,
                      delay: index * 0.08,
                    }}
                    whileHover={{
                      y: -8,
                    }}
                    className="rounded-3xl bg-white p-8 shadow-xl"
                  >

                    <div className="mb-5 flex text-gold">
                      {[1,2,3,4,5].map((i)=>(
                        <Star key={i} className="mr-1 h-5 w-5 fill-current"/>
                      ))}
                    </div>

                    <p className="leading-8 text-muted-foreground">
                      "{review.review}"
                    </p>

                    <div className="mt-8">

                      <h4 className="text-xl font-semibold">
                        {review.name}
                      </h4>

                      <p className="text-muted-foreground">
                        {review.city}
                      </p>

                    </div>

                  </motion.div>

                ))}

              </div>

            </div>
          </section>
        );
      }

      /* ===========================================================
        LOCATION
      =========================================================== */

      function MapSection() {
        return (
          <section className="py-24">

            <div className="mx-auto max-w-7xl px-6">

              <div className="overflow-hidden rounded-[40px] bg-gradient-to-r from-maroon to-[#7B1113] text-white shadow-2xl">

                <div className="grid lg:grid-cols-2">

                  {/* LEFT */}

                  <div className="p-12 lg:p-16">

                    <p className="uppercase tracking-[0.35em] text-gold-soft">

                      Visit Us

                    </p>

                    <h2 className="mt-5 font-display text-5xl font-bold leading-tight">

                      Hotel Highway Ganpati

                    </h2>

                    <p className="mt-8 text-lg leading-8 text-white/90">

                      NH-48, Near Power House,
                      Pootli,
                      Kotputli,
                      Rajasthan.

                      Experience comfortable rooms,
                      delicious food and premium hospitality.

                    </p>

                    <div className="mt-10 space-y-4">

                      <div className="flex items-center gap-3">

                        <Phone className="h-5 w-5 text-gold"/>

                        <span>+91 74138 59293</span>

                      </div>

                      <div className="flex items-center gap-3">

                        <MapPin className="h-5 w-5 text-gold"/>

                        <span>NH-48, Pootli, Kotputli</span>

                      </div>

                    </div>

                    <div className="mt-10 flex flex-wrap gap-4">

                      <BookNowButton
                        text="Book Now"
                        className="rounded-full bg-gold px-8 py-4 font-semibold text-black"
                      />

                      <a
                        href="https://wa.me/917413859293"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-full bg-[#25D366] px-8 py-4 font-semibold text-white hover:bg-[#1EBE5D] transition"
                      >
                        <FaWhatsapp className="mr-2 h-5 w-5"/>
                        WhatsApp
                      </a>

                    </div>

                  </div>

                  {/* MAP */}

                  <iframe
                    title="Hotel Highway Ganpati"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.1674762782523!2d76.1757063!3d27.6812182!2m3!1f0!2f0!3f0!0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396d4159cab7fea5%3A0x1e5717709f3bf9c2!2sGanpati%20Hotel%20%26%20Restaurant!5e0!3m2!1sen!2sin!4v1783440535051!5m2!1sen!2sin"
                    className="min-h-[500px] w-full border-0"
                    loading="lazy"
                  />

                </div>

              </div>

            </div>

          </section>
        );
      }