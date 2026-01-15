import { motion } from "framer-motion";

export default function Home() {
  const services = [
    {
      title: "Residential Interiors",
      desc: "Elegant homes designed for comfort, functionality, and timeless appeal.",
    },
    {
      title: "Modular Kitchens",
      desc: "Precision-crafted kitchens combining beauty, efficiency, and durability.",
    },
    {
      title: "Modular Wardrobes",
      desc: "Smart storage solutions with premium finishes and flawless space utilization.",
    },
    {
      title: "Commercial Interiors",
      desc: "Functional and aesthetic interiors for offices, retail, and commercial spaces.",
    },
  ];

  return (
    <main className="w-full">

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="Luxury Interior"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60 dark:bg-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <img
            src="/images/logo.png"
            alt="Shree Kanta Interiors"
            className="mx-auto mb-8 w-32"
          />

          <h1 className="font-serif text-5xl md:text-7xl mb-6 text-white">
            Timeless Luxury Interiors
          </h1>

          <p className="text-neutral-300 text-lg md:text-xl leading-relaxed">
            Bespoke interior solutions crafted with precision, elegance,
            and uncompromising quality.
          </p>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="bg-neutral-50 dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto px-6 py-32">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-8 text-neutral-900 dark:text-white"
          >
            Why Shree Kanta Interiors
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-neutral-600 dark:text-neutral-300 max-w-3xl leading-relaxed"
          >
            At Shree Kanta Interiors, we believe luxury lies in the details.
            From concept to execution, every project is handled with
            meticulous craftsmanship, premium materials, and thoughtful
            design — creating spaces that feel refined, functional,
            and enduring.
          </motion.p>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="bg-neutral-100 dark:bg-neutral-900">
        <div className="max-w-6xl mx-auto px-6 py-32">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-16 text-center text-neutral-900 dark:text-white"
          >
            Our Expertise
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-10">
            {services.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group bg-white dark:bg-neutral-950 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition"
              >
                <h3 className="font-serif text-2xl mb-4 text-neutral-900 dark:text-white group-hover:text-gold transition">
                  {item.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-neutral-50 dark:bg-neutral-950">
        <div className="max-w-6xl mx-auto px-6 py-32 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-16 text-neutral-900 dark:text-white"
          >
            Our Process
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-12">
            {["Design", "Build", "Deliver"].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-8"
              >
                <h3 className="font-serif text-2xl mb-4 text-gold">
                  {step}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-300">
                  {step === "Design" &&
                    "Understanding your vision and translating it into refined design concepts."}
                  {step === "Build" &&
                    "Executing with precision using premium materials and skilled craftsmanship."}
                  {step === "Deliver" &&
                    "Timely delivery of spaces that exceed expectations and stand the test of time."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-neutral-100 dark:bg-neutral-950">
        <div className="py-32 text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="font-serif text-4xl mb-6 text-neutral-900 dark:text-white"
          >
            Elevate the Way You Live & Work
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto"
          >
            Experience interiors that combine luxury, intelligence,
            and enduring craftsmanship.
          </motion.p>
        </div>
      </section>

    </main>
  );
}
