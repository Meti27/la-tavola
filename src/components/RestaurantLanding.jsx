import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiMenu, FiX, FiMapPin, FiPhone, FiClock, FiInstagram, FiStar } from "react-icons/fi";
import heroImage from "../assets/restaurant-interior.jpg";

const container = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";
const sectionPad = "py-14 sm:py-16";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: "easeOut" },
  }),
};

const pop = {
  hidden: { opacity: 0, scale: 0.97, y: 8 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, scale: 0.98, y: 8, transition: { duration: 0.2 } },
};

function useScrolled(threshold = 16) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90 backdrop-blur">
      {children}
    </span>
  );
}

function NavLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="text-sm font-medium text-neutral-200 hover:text-white transition"
    >
      {children}
    </a>
  );
}

function Button({ children, href, onClick, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2";
  const styles =
    variant === "primary"
      ? "bg-[#D4AF37] text-neutral-950 hover:brightness-110 focus:ring-[#D4AF37] focus:ring-offset-neutral-950"
      : "bg-white/10 text-white hover:bg-white/15 border border-white/15 focus:ring-white focus:ring-offset-neutral-950";
  const Comp = href ? "a" : "button";
  return (
    <Comp href={href} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {children}
    </Comp>
  );
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8">
      <div className="text-xs font-semibold tracking-[0.28em] text-neutral-500">
        {eyebrow}
      </div>
      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-neutral-900">
        {title}
      </h2>
      {subtitle ? <p className="mt-3 max-w-2xl text-neutral-600">{subtitle}</p> : null}
    </div>
  );
}

function FoodCard({ item, index }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={index}
      className="group rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-neutral-900">{item.name}</h3>
            {item.tag ? (
              <span className="rounded-full bg-[#f6f0df] px-2 py-0.5 text-xs font-medium text-neutral-800 border border-[#e9ddbc]">
                {item.tag}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-neutral-600">{item.desc}</p>
        </div>
        <div className="text-sm font-semibold text-neutral-900">{item.price}</div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {item.meta.map((m) => (
          <span
            key={m}
            className="rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs text-neutral-700"
          >
            {m}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function Testimonial({ t, index }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      custom={index}
      className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-1 text-neutral-900">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar key={i} />
        ))}
      </div>
      <p className="mt-3 text-neutral-700">{t.quote}</p>
      <div className="mt-4 text-sm font-semibold text-neutral-900">{t.name}</div>
      <div className="text-sm text-neutral-500">{t.meta}</div>
    </motion.div>
  );
}

export default function RestaurantLanding() {
  const scrolled = useScrolled();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Menu", href: "#menu" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
    { label: "Reserve", href: "#reserve" },
    { label: "Contact", href: "#contact" },
  ];

  const menu = useMemo(
    () => [
      {
        name: "Tagliatelle al Tartufo",
        desc: "Handmade pasta, parmesan cream, black truffle, herbs.",
        price: "€18",
        tag: "Signature",
        meta: ["Fresh Pasta", "Vegetarian option"],
      },
      {
        name: "Bistecca alla Griglia (300g)",
        desc: "Char-grilled ribeye, rosemary butter, seasonal sides.",
        price: "€29",
        tag: "Best Seller",
        meta: ["Premium cut", "Medium-rare recommended"],
      },
      {
        name: "Burrata & Pomodori",
        desc: "Heirloom tomatoes, basil oil, sea salt, aged balsamic.",
        price: "€12",
        tag: "Antipasto",
        meta: ["Light", "Gluten-free"],
      },
      {
        name: "Tiramisù Classico",
        desc: "Espresso-soaked savoiardi, mascarpone, cocoa.",
        price: "€9",
        tag: "Dolce",
        meta: ["House-made", "Customer favorite"],
      },
    ],
    []
  );

  const testimonials = useMemo(
    () => [
      {
        quote:
          "Elegant atmosphere, flawless service, and pasta that tastes like Italy. The truffle dish is unforgettable.",
        name: "Sofia M.",
        meta: "Google Review • Hamburg",
      },
      {
        quote:
          "Perfect for a date night. Excellent wine list and steaks cooked exactly right. We’ll be back soon.",
        name: "Daniel K.",
        meta: "Google Review • Berlin",
      },
      {
        quote:
          "Premium vibe with amazing plating. Every detail feels intentional and high-end.",
        name: "Lena R.",
        meta: "Google Review • Munich",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white font-body">
      {/* Subtle texture + glow */}
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute left-1/2 top-[-240px] h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      </div>

      {/* Navbar */}
      <header
        className={`fixed top-0 z-50 w-full transition ${
          scrolled ? "bg-neutral-950/85 backdrop-blur border-b border-white/10" : "bg-transparent"
        }`}
      >
        <div className={`${container} h-16 flex items-center justify-between`}>
          <a href="#top" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-white/10 border border-white/10 grid place-items-center font-semibold">
              LT
            </div>
            <div className="leading-tight">
              <div className="font-semibold tracking-wide">La Tavola</div>
              <div className="text-xs text-neutral-300">Italian Fine Dining</div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <NavLink key={l.href} href={l.href}>
                {l.label}
              </NavLink>
            ))}
            <Button href="#reserve" className="ml-2">
              Reserve
            </Button>
          </nav>

          <button
            onClick={() => setOpen(true)}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-2.5"
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur"
            >
              <motion.div
                variants={pop}
                initial="hidden"
                animate="show"
                exit="exit"
                className="absolute right-4 top-4 left-4 rounded-2xl border border-white/10 bg-neutral-950 p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="font-semibold">Navigation</div>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-white/10 bg-white/5 p-2"
                    aria-label="Close menu"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium"
                    >
                      {l.label}
                    </a>
                  ))}
                  <Button href="#reserve" onClick={() => setOpen(false)} className="w-full">
                    Reserve a Table
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <main id="top" className="pt-16">
        <section className="relative">
         <div className="absolute inset-0">
  {/* Background image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{ backgroundImage: `url(${heroImage})` }}
  />

  {/* Dark overlay for text readability */}
  <div className="absolute inset-0 bg-black/55" />

  {/* Warm golden glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.25),transparent_55%)]" />
</div>


          <div className={`${container} relative ${sectionPad} pb-16 sm:pb-20`}>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex flex-wrap items-center gap-2">
                  <Badge><FiMapPin /> Hamburg, Germany</Badge>
                  <Badge><FiStar /> 4.9 • 1,200+ reviews</Badge>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={1}
                  className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05]"
                >
                  Italian fine dining with{" "}
                  <span className="text-[#D4AF37]">timeless</span> elegance.
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  custom={2}
                  className="mt-5 max-w-xl text-neutral-200/90 leading-relaxed"
                >
                  Seasonal ingredients, handmade pasta, premium cuts, and a warm luxury atmosphere.
                  Reserve your table in seconds.
                </motion.p>

                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-7 flex flex-col sm:flex-row gap-3">
                  <Button href="#reserve">Reserve a Table</Button>
                  <Button href="#menu" variant="ghost">
                    View Menu Highlights
                  </Button>
                </motion.div>

                <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <div className="text-xs text-neutral-300 flex items-center gap-2"><FiClock /> Hours</div>
                    <div className="mt-1 font-semibold">12:00 – 23:00</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <div className="text-xs text-neutral-300 flex items-center gap-2"><FiPhone /> Phone</div>
                    <div className="mt-1 font-semibold">+49 000 000 000</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                    <div className="text-xs text-neutral-300 flex items-center gap-2"><FiMapPin /> Location</div>
                    <div className="mt-1 font-semibold">City Center</div>
                  </div>
                </motion.div>
              </div>

              {/* Hero card (premium “special”) */}
              <motion.div
                initial={reduceMotion ? {} : { opacity: 0, y: 22 }}
                animate={reduceMotion ? {} : { opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative"
              >
                <div className="rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl">
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-800">
                    <div className="p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37]">
                            CHEF’S SPECIAL
                          </div>
                          <div className="mt-2 text-2xl font-display font-semibold">
                            Tagliatelle al Tartufo
                          </div>
                          <div className="mt-2 text-sm text-neutral-200/80">
                            Truffle shaved at the table • handmade pasta daily
                          </div>
                        </div>
                        <div className="rounded-xl bg-white/10 border border-white/10 px-3 py-2 text-sm font-semibold">
                          €18
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="text-xs text-neutral-300">Pairing</div>
                          <div className="mt-1 text-sm text-white/90">Barolo • Pinot Grigio</div>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                          <div className="text-xs text-neutral-300">Ambience</div>
                          <div className="mt-1 text-sm text-white/90">Warm • Elegant • Calm</div>
                        </div>
                      </div>

                      <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="text-xs text-neutral-300">Tonight availability</div>
                        <div className="mt-2 flex items-center gap-2">
                          <div className="h-2 flex-1 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "68%" }}
                              transition={{ duration: 1.1, ease: "easeOut" }}
                              className="h-full bg-[#D4AF37]/80"
                            />
                          </div>
                          <div className="text-sm font-semibold">68%</div>
                        </div>
                      </div>

                      <div className="mt-6 flex gap-3">
                        <Button href="#reserve" className="flex-1">Reserve</Button>
                        <a
                          href="#menu"
                          className="flex-1 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold hover:bg-white/15 transition"
                        >
                          Menu
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pointer-events-none absolute -z-10 -bottom-8 -right-10 h-40 w-40 rounded-full bg-[#D4AF37]/15 blur-3xl" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Menu */}
        <section id="menu" className="bg-white text-neutral-900">
          <div className={`${container} ${sectionPad}`}>
            <SectionTitle
              eyebrow="MENU HIGHLIGHTS"
              title="Signature dishes your guests will remember"
              subtitle="Clean, premium layout designed to convert. Swap in real dishes and prices later."
            />
            <div className="grid md:grid-cols-2 gap-4">
              {menu.map((item, idx) => (
                <FoodCard key={item.name} item={item} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="bg-neutral-50 text-neutral-900">
          <div className={`${container} ${sectionPad}`}>
            <SectionTitle
              eyebrow="GALLERY"
              title="Luxury visuals — without heavy features"
              subtitle="Right now it’s styled placeholders. Later we plug in real photos and it will look even better."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                ["Elegant interior", "Warm lighting, modern design"],
                ["Signature plating", "Aesthetic presentation"],
                ["Wine & cocktails", "Curated pairings"],
                ["Chef’s specials", "Seasonal ingredients"],
                ["Private events", "Business dinners & birthdays"],
                ["Dolci corner", "House-made classics"],
              ].map(([t, s], idx) => (
                <motion.div
                  key={t}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-80px" }}
                  custom={idx}
                  className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-white to-neutral-100 p-6 shadow-sm"
                >
                  <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#D4AF37]/15 blur-2xl" />
                  <div className="absolute -left-20 -bottom-20 h-48 w-48 rounded-full bg-neutral-200/40 blur-2xl" />
                  <div className="relative">
                    <div className="text-xs font-semibold tracking-[0.22em] text-neutral-500">
                      FEATURED
                    </div>
                    <div className="mt-2 text-lg font-semibold text-neutral-900">{t}</div>
                    <div className="mt-1 text-sm text-neutral-600">{s}</div>

                    <div className="mt-5 flex items-center gap-2 text-sm font-medium text-neutral-800">
                      <FiInstagram />
                      <span>View on Instagram</span>
                      <span className="ml-auto text-neutral-500">↗</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-white text-neutral-900">
          <div className={`${container} ${sectionPad}`}>
            <SectionTitle
              eyebrow="REVIEWS"
              title="Trust that drives reservations"
              subtitle="High-end restaurants win on reputation. This section sells the experience."
            />
            <div className="grid lg:grid-cols-3 gap-4">
              {testimonials.map((t, idx) => (
                <Testimonial key={t.name} t={t} index={idx} />
              ))}
            </div>
          </div>
        </section>

        {/* Reserve */}
        <section id="reserve" className="bg-neutral-950 text-white">
          <div className={`${container} ${sectionPad}`}>
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <div className="text-xs font-semibold tracking-[0.28em] text-white/60">RESERVATION</div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold">
                  Reserve your table
                </h2>
                <p className="mt-3 max-w-xl text-neutral-200/90">
                  Demo form that looks real and premium. Later connect it to WhatsApp, email, or a booking provider.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Badge><FiClock /> Same-day availability</Badge>
                  <Badge><FiStar /> Fast confirmations</Badge>
                </div>
              </div>

              <motion.form
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 shadow-2xl"
                onSubmit={(e) => e.preventDefault()}
              >
                <motion.div variants={fadeUp} custom={0} className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-300">Full name</label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                      placeholder="e.g. Anna Müller"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-300">Phone</label>
                    <input
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                      placeholder="+49 ..."
                    />
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} custom={1} className="mt-4 grid sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-neutral-300">Date</label>
                    <input
                      type="date"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-300">Time</label>
                    <input
                      type="time"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-neutral-300">Guests</label>
                    <select className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30">
                      {[1,2,3,4,5,6,7,8].map(n => (
                        <option key={n} value={n} className="text-neutral-900">{n}</option>
                      ))}
                    </select>
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} custom={2} className="mt-4">
                  <label className="text-xs text-neutral-300">Message (optional)</label>
                  <textarea
                    rows={4}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                    placeholder="Allergies, special requests, etc."
                  />
                </motion.div>

                <motion.div variants={fadeUp} custom={3} className="mt-5 flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 rounded-xl bg-[#D4AF37] text-neutral-950 px-4 py-3 text-sm font-semibold hover:brightness-110 transition">
                    Request Reservation
                  </button>
                  <a
                    className="flex-1 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/15 transition"
                    href="#contact"
                  >
                    Contact First
                  </a>
                </motion.div>

                <div className="mt-4 text-xs text-neutral-400">
                  Demo form — connect to email/WhatsApp/booking system later.
                </div>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Contact */}
        <footer id="contact" className="bg-neutral-50 text-neutral-900">
          <div className={`${container} ${sectionPad}`}>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-xl bg-neutral-900 text-white grid place-items-center font-semibold">
                    LT
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">La Tavola</div>
                    <div className="text-sm text-neutral-500">Italian Fine Dining</div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-neutral-600">
                  Premium dining experience in the heart of the city. Fresh ingredients, handcrafted dishes,
                  and elegant ambiance.
                </p>

                <div className="mt-5 space-y-2 text-sm text-neutral-700">
                  <div className="flex items-center gap-2"><FiMapPin /> Example Street 12, Hamburg</div>
                  <div className="flex items-center gap-2"><FiPhone /> +49 000 000 000</div>
                  <div className="flex items-center gap-2"><FiClock /> 12:00 – 23:00</div>
                  <div className="flex items-center gap-2"><FiInstagram /> @latavola.restaurant</div>
                </div>
              </div>

              <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                  <div className="font-semibold">Visit us</div>
                  <p className="mt-2 text-sm text-neutral-600">
                    Example Street 12, 20095 Hamburg
                  </p>
                  <div className="mt-4 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100">
                    <div className="h-44 grid place-items-center text-sm text-neutral-500">
                      Map embed placeholder
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                  <div className="font-semibold">Reserve faster</div>
                  <p className="mt-2 text-sm text-neutral-600">
                    One-tap call or WhatsApp makes restaurant owners very happy.
                  </p>
                  <div className="mt-4 flex flex-col gap-3">
                    <a className="w-full rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition text-center" href="#reserve">
                      Reserve Now
                    </a>
                    <a className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition text-center" href="tel:+49000000000">
                      Call Restaurant
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-sm text-neutral-500">
              <div>© {new Date().getFullYear()} La Tavola — Demo Website</div>
              <div className="flex gap-4">
                <a className="hover:text-neutral-800" href="#menu">Menu</a>
                <a className="hover:text-neutral-800" href="#gallery">Gallery</a>
                <a className="hover:text-neutral-800" href="#reviews">Reviews</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
