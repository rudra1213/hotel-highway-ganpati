      import { createFileRoute } from "@tanstack/react-router";
      import { useState } from "react";
      import { motion, AnimatePresence } from "framer-motion";
      import { Layout } from "@/components/Layout";
      import { PageHeader } from "@/components/PageHeader";
      import restaurant1 from "@/assets/images/restaurants.webp";
      import restaurant2 from "@/assets/images/restaurants1.webp";
      import { Leaf, Utensils, Users, Clock } from "lucide-react";
      import menu1 from "@/assets/menu/menu1.jpg";
      import menu2 from "@/assets/menu/menu2.jpg";
      import menu3 from "@/assets/menu/menu3.jpg";
      import menu4 from "@/assets/menu/menu4.jpg";
      import menu5 from "@/assets/menu/menu5.jpg";
      import menu6 from "@/assets/menu/menu6.jpg";
      import { BookNowButton } from "@/components/BookNowButton";


      const menuImages = [
        menu1,
        menu2,
        menu3,
        menu4,
        menu5,
        menu6,
      ];

      export const Route = createFileRoute("/restaurant")({
        head: () => ({
          meta: [
            { title: "Restaurant — Hotel Highway Ganpati" },
            { name: "description", content: "Pure-vegetarian multi-cuisine restaurant at Hotel Highway Ganpati — North Indian, South Indian, Chinese and snacks served 24×7." },
            { property: "og:image", content: restaurant1 },
          ],
        }),
        component: RestaurantPage,
      });

      function RestaurantPage() {
        const [selectedImage, setSelectedImage] = useState<string | null>(null);
        const menu = [
          { title: "North Indian", items: ["Thali", "Dal Makhani", "Paneer Butter Masala", "Roti / Naan"] },
          { title: "South Indian", items: ["Masala Dosa", "Idli Sambar", "Uttapam", "Filter Coffee"] },
          { title: "Chinese", items: ["Veg Noodles", "Manchurian", "Fried Rice", "Spring Rolls"] },
          { title: "Snacks & Chai", items: ["Samosa", "Pakora", "Sandwich", "Masala Chai"] },
        ];

        return (
          <Layout>
          <PageHeader
        eyebrow="100% Pure Vegetarian Restaurant"
        title="A Premium Dining Experience"
        subtitle="Delicious North Indian, South Indian, Chinese, Breakfast & Beverages served fresh every day for families, travellers and tour groups."
        image={restaurant1}
      />
      <section className="relative -mt-10 z-20">

      <div className="mx-auto max-w-7xl px-4">

      <div className="grid gap-6 grid-cols-2 lg:grid-cols-4">

      {[
      {
      number:"100%",
      title:"Pure Vegetarian"
      },

      {
      number:"24×7",
      title:"Restaurant Open"
      },

      {
      number:"Fresh",
      title:"Daily Ingredients"
      },

      {
      number:"Family",
      title:"Dining Hall"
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
      y:-6
      }}

      className="rounded-[28px] bg-white p-8 shadow-xl border border-[#efe5d2] text-center"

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
      {/* ===========================================================
          SIGNATURE DISHES
      =========================================================== */}

      <section className="py-24 bg-[#faf7f2]">

      <div className="mx-auto max-w-7xl px-4">

      <div className="text-center">

      <p className="uppercase tracking-[0.35em] text-maroon text-sm">

      SIGNATURE DISHES

      </p>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Our Most Loved Dishes

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground leading-8">

      Freshly prepared by experienced chefs using quality ingredients,
      bringing authentic taste to every meal.

      </p>

      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {[
      {
      image:menu1,
      title:"Paneer Butter Masala",
      type:"North Indian"
      },

      {
      image:menu2,
      title:"Veg Deluxe Thali",
      type:"Traditional"
      },

      {
      image:menu3,
      title:"Masala Dosa",
      type:"South Indian"
      },

      {
      image:menu4,
      title:"Veg Hakka Noodles",
      type:"Chinese"
      },

      {
      image:menu5,
      title:"Chole Bhature",
      type:"Breakfast"
      },

      {
      image:menu6,
      title:"Masala Chai",
      type:"Beverages"
      }

      ].map((dish,index)=>(

      <motion.div

      key={dish.title}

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
      delay:index*.08
      }}

      whileHover={{
      y:-8
      }}

      className="group overflow-hidden rounded-[32px] bg-white shadow-xl transition-all hover:shadow-2xl"

      >

      <div className="relative h-72 overflow-hidden">

      <img

      src={dish.image}

      alt={dish.title}

      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"

      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent"/>

      <span className="absolute left-5 top-5 rounded-full bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white">

      🌿 Pure Veg

      </span>

      <div className="absolute bottom-5 left-5">

      <h3 className="font-display text-3xl text-white">

      {dish.title}

      </h3>

      <p className="mt-2 text-gold">

      {dish.type}

      </p>

      </div>

      </div>

      <div className="p-7">

      <p className="leading-7 text-muted-foreground">

      Prepared fresh every day using quality ingredients, authentic recipes and traditional flavours.

      </p>

      </div>

      </motion.div>

      ))}

      </div>

      </div>

      </section>

      {/* ===========================================================
          FOOD CATEGORIES
      =========================================================== */}

      <section className="py-24 bg-white">

      <div className="mx-auto max-w-7xl px-4">

      <div className="text-center mb-16">

      <p className="uppercase tracking-[0.35em] text-maroon">

      OUR SPECIALITIES

      </p>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Explore Our Food Categories

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground">

      From traditional Indian meals to delicious Chinese dishes,
      our menu has something for everyone.

      </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {[

      {
      icon:"🍛",
      title:"North Indian",
      desc:"Rich curries, paneer dishes, dal, naan and traditional thalis."
      },

      {
      icon:"🥞",
      title:"South Indian",
      desc:"Fresh dosa, idli, uttapam and authentic filter coffee."
      },

      {
      icon:"🍜",
      title:"Chinese",
      desc:"Veg noodles, fried rice, Manchurian and delicious snacks."
      },

      {
      icon:"🥪",
      title:"Breakfast",
      desc:"Healthy breakfast options served fresh every morning."
      },

      {
      icon:"☕",
      title:"Tea & Coffee",
      desc:"Masala tea, coffee and refreshing beverages."
      },

      {
      icon:"🍟",
      title:"Fast Food",
      desc:"Quick bites perfect for travellers on the highway."
      }

      ].map((item,index)=>(

      <motion.div

      key={item.title}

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
      delay:index*.08
      }}

      whileHover={{
      y:-8,
      scale:1.02
      }}

      className="rounded-[30px] border border-[#EFE5D2] bg-[#faf7f2] p-8 shadow-lg"

      >

      <div className="text-5xl">

      {item.icon}

      </div>

      <h3 className="mt-6 font-display text-3xl">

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

            <section className="py-20 md:py-28">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-4">
                {[
                  { icon: Leaf, title: "100% Vegetarian" },
                  { icon: Utensils, title: "Multi-Cuisine" },
                  { icon: Users, title: "Group Dining" },
                  { icon: Clock, title: "Open 24×7" },
                ].map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="rounded-2xl bg-card p-6 border border-border/60 flex items-center gap-4"
                  >
                    <div className="h-12 w-12 rounded-xl bg-gold/15 grid place-items-center text-maroon">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <div className="font-display text-lg">{f.title}</div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* ===========================================================
          RESTAURANT STORY
      =========================================================== */}

      <section className="py-24 bg-[#faf7f2]">

      <div className="mx-auto max-w-7xl px-4">

      <div className="grid gap-16 lg:grid-cols-2 items-center">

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

      className="relative"

      >

      <img

      src={restaurant2}

      alt="Hotel Highway Ganpati dining area"

      className="rounded-[36px] shadow-2xl object-cover h-[650px] w-full"

      />

      <div className="absolute -bottom-8 -right-8 hidden lg:block rounded-[28px] bg-maroon p-8 shadow-2xl">

      <h3 className="font-display text-5xl font-bold text-gold">

      100%

      </h3>

      <p className="mt-2 text-white">

      Pure Vegetarian

      </p>

      </div>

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

      >

      <p className="uppercase tracking-[0.35em] text-maroon">

      WELCOME TO OUR RESTAURANT

      </p>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Fresh Food,

      <span className="text-gold">

      Honest Hospitality

      </span>

      </h2>

      <p className="mt-8 text-lg leading-9 text-muted-foreground">

      At Hotel Highway Ganpati,
      our restaurant is more than just a place to eat.

      We proudly serve delicious,
      freshly prepared vegetarian food in a clean,
      comfortable and family-friendly environment.

      </p>

      <p className="mt-6 text-lg leading-9 text-muted-foreground">

      Whether you're stopping during a long highway journey
      or enjoying dinner with your family,
      our chefs prepare every meal using quality ingredients
      and authentic recipes.

      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">

      {[
      "100% Pure Veg",
      "Fresh Ingredients",
      "Family Dining",
      "Quick Service",
      "Clean Kitchen",
      "Highway Convenience"

      ].map((item)=>(

      <div

      key={item}

      className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-md"

      >

      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/20 font-bold text-gold">

      ✓

      </div>

      <span className="font-medium">

      {item}

      </span>

      </div>

      ))}

      </div>

      </motion.div>

      </div>

      </div>

      </section>
            
          {/* ===========================================================
          MENU GALLERY
      =========================================================== */}

      <section className="py-24 bg-white">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

      <div className="text-center">

      <p className="uppercase tracking-[0.35em] text-maroon">

      OUR MENU

      </p>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Explore Our Complete Menu

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground">

      Browse our carefully crafted menu featuring North Indian,
      South Indian, Chinese, Breakfast, Snacks,
      Tea, Coffee and refreshing beverages.

      </p>

      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {menuImages.map((image,index)=>(

      <motion.div

      key={index}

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
      delay:index*.08
      }}

      whileHover={{
      y:-10
      }}

      className="group overflow-hidden rounded-[34px] bg-white shadow-2xl"

      >

      <div className="relative overflow-hidden">

      <img

      src={image}

      alt={`Menu ${index+1}`}

      onClick={()=>setSelectedImage(image)}

      className="h-[420px] w-full cursor-pointer object-cover transition duration-700 group-hover:scale-110"

      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent"/>

      <div className="absolute bottom-5 left-5">

      <span className="rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-maroon backdrop-blur">

      Menu Page {index+1}

      </span>

      </div>

      </div>

      </motion.div>

      ))}

      </div>

      </div>

      </section>  
      {/* ===========================================================
          WHY DINE WITH US
      =========================================================== */}

      <section className="py-24 bg-[#faf7f2]">

      <div className="mx-auto max-w-7xl px-4">

      <div className="text-center">

      <p className="uppercase tracking-[0.35em] text-maroon">

      WHY CHOOSE US

      </p>

      <h2 className="mt-5 font-display text-5xl font-bold">

      Why Guests Love
      Our Restaurant

      </h2>

      <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-muted-foreground">

      Thousands of travellers stop at Hotel Highway Ganpati
      for delicious vegetarian food,
      quick service and genuine hospitality.

      </p>

      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {[

      {
      icon:"🥗",
      title:"Fresh Ingredients",
      desc:"Every dish is prepared using fresh vegetables and quality ingredients."
      },

      {
      icon:"🧑‍🍳",
      title:"Experienced Chefs",
      desc:"Our chefs prepare every meal with authentic recipes and traditional flavours."
      },

      {
      icon:"🧼",
      title:"Hygienic Kitchen",
      desc:"Clean kitchen and strict food hygiene standards maintained every day."
      },

      {
      icon:"👨‍👩‍👧‍👦",
      title:"Family Friendly",
      desc:"Comfortable dining hall perfect for families, groups and tour travellers."
      },

      {
      icon:"⚡",
      title:"Fast Service",
      desc:"Quick food preparation and prompt service even during busy hours."
      },

      {
      icon:"📍",
      title:"Prime Highway Location",
      desc:"Conveniently located on NH-48, making it the perfect stop for every journey."
      }

      ].map((item,index)=>(

      <motion.div

      key={item.title}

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
      delay:index*.08
      }}

      whileHover={{
      scale:1.03,
      y:-8
      }}

      className="rounded-[30px] border border-[#EFE5D2] bg-white p-8 shadow-xl"

      >

      <div className="text-5xl">

      {item.icon}

      </div>

      <h3 className="mt-6 font-display text-2xl font-semibold">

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
          RESERVE YOUR TABLE
      =========================================================== */}

      <section className="py-24">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

      <motion.div

      initial={{opacity:0,scale:.96}}

      whileInView={{opacity:1,scale:1}}

      viewport={{once:true}}

      transition={{duration:.7}}

      className="overflow-hidden rounded-[40px] bg-gradient-to-r from-[#5E0F17] via-maroon to-[#8B1E28] px-10 py-16 shadow-2xl"

      >

      <div className="grid items-center gap-12 lg:grid-cols-2">

      <div>

      <p className="uppercase tracking-[0.4em] text-gold-soft">

      RESERVE YOUR TABLE

      </p>

      <h2 className="mt-6 font-display text-4xl md:text-6xl font-bold text-white">

      Enjoy Great Food
      With Great Company

      </h2>

      <p className="mt-8 text-lg leading-9 text-white/90">

      Whether you're travelling on NH-48,
      planning a family dinner,
      hosting a group meal
      or stopping for breakfast,
      our restaurant is always ready to welcome you.

      Fresh food.
      Warm hospitality.
      Comfortable dining.

      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">

      <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

      <h4 className="font-semibold text-white">

      🌿 100% Pure Vegetarian

      </h4>

      </div>

      <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

      <h4 className="font-semibold text-white">

      🕒 Open 24×7

      </h4>

      </div>

      <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

      <h4 className="font-semibold text-white">

      👨‍👩‍👧 Family Dining

      </h4>

      </div>

      <div className="rounded-2xl bg-white/10 p-5 backdrop-blur">

      <h4 className="font-semibold text-white">

      🚗 Large Parking

      </h4>

      </div>

      </div>

      </div>

      <div className="flex flex-col gap-5">

      <a

      href="tel:+917413859293"

      className="rounded-full bg-gold px-8 py-4 text-center text-lg font-bold text-black transition-all hover:scale-[1.03]"

      >

      📞 Call Now

      </a>

      <a

      href="https://wa.me/917413859293"

      target="_blank"

      rel="noopener noreferrer"

      className="rounded-full bg-[#25D366] px-8 py-4 text-center text-lg font-bold text-white transition hover:bg-[#1EBE5D]"

      >

      💬 WhatsApp Booking

      </a>

      <BookNowButton

      text="Reserve Your Table"

      className="rounded-full bg-white px-8 py-4 text-maroon font-bold hover:bg-gray-100"

      />

      </div>

      </div>

      </motion.div>

      </div>

      </section>
      <AnimatePresence>

      {selectedImage && (

      <motion.div

      initial={{opacity:0}}

      animate={{opacity:1}}

      exit={{opacity:0}}

      onClick={()=>setSelectedImage(null)}

      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-6"

      >

      <motion.div

      initial={{scale:.85}}

      animate={{scale:1}}

      exit={{scale:.85}}

      transition={{duration:.35}}

      className="relative"

      >

      <button

      onClick={()=>setSelectedImage(null)}

      className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-2xl font-bold shadow-xl"

      >

      ×

      </button>

      <img

      src={selectedImage}

      alt="Menu enlarged view"

      className="max-h-[90vh] max-w-[95vw] rounded-[28px] shadow-[0_20px_80px_rgba(0,0,0,.5)]"

      />

      </motion.div>

      </motion.div>

      )}

      </AnimatePresence>

            </Layout>
          
        );
      }