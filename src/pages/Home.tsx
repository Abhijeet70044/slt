import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Leaf,
  Users,
  Award,
  TrendingUp,
  Building2,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProductCard from "../components/ProductCard";
import { products, brands } from "../data/products";

const stats = [
  { icon: Award, value: "12+", label: "Years Experience" },
  { icon: Users, value: "5000+", label: "Happy Clients" },
  { icon: TrendingUp, value: "50+", label: "Brand Partners" },
  { icon: Building2, value: "10,000+", label: "Projects Delivered" },
];

const whyChoose = [
  "Wide range of lighting solutions",
  "Quality-assured products",
  "Competitive pricing",
  "Energy-efficient technologies",
  "Customer Centric Approach",
  "Solutions for all project types",
  "Well Managed Supply chain",
  "Ready availability of stocks",
];

const sectors = [
  { icon: "🏠", label: "Residential" },
  { icon: "🏢", label: "Commercial" },
  { icon: "🏗️", label: "Infrastructure" },
  { icon: "🏭", label: "Industrial" },
  { icon: "🏨", label: "Hospitality" },
  { icon: "🏥", label: "Healthcare" },
];

const featuredProducts = products.slice(0, 6);

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ───── HERO SECTION ───── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Surya Lighting Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/70 to-gray-950/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-gray-950/30" />
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-amber-400/20"
              style={{
                width: Math.random() * 6 + 2,
                height: Math.random() * 6 + 2,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 3,
                delay: Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            <motion.span
              className="inline-block text-amber-400 text-sm font-semibold tracking-[0.25em] uppercase mb-4"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Est. 2013 · Delhi, India
            </motion.span>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
            >
              Illuminate Your{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
                World
              </span>{" "}
              with Surya
            </motion.h1>

            <motion.p
              className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Innovative & smart lighting solutions for residential, commercial,
              infrastructural and industrial applications. Energy-efficient products
              with unmatched quality and reliability.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full shadow-xl shadow-amber-500/40 hover:shadow-amber-500/70 hover:scale-105 transition-all duration-300 text-sm sm:text-base"
              >
                Explore Products <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300 text-sm sm:text-base"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-px h-12 bg-gradient-to-b from-amber-400 to-transparent" />
          <span className="text-amber-400/60 text-xs tracking-widest uppercase">Scroll</span>
        </motion.div>
      </section>

      {/* ───── STATS ───── */}
      <section className="py-12 bg-gray-950 border-y border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-500/10 rounded-full mb-3 group-hover:bg-amber-500/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-amber-400" />
                </div>
                <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── ABOUT SNIPPET ───── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading
                label="Who We Are"
                title="More Than Just Lighting"
                subtitle="Surya Lighting AV & UV Technologies offers a comprehensive range of modern and appropriate electrical solutions designed to meet the diverse requirements of homes, offices, retail spaces, hospitals, warehouses, hospitality sectors and industrial plants."
                align="left"
              />
              <motion.p
                className="text-gray-600 text-sm leading-relaxed mt-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                We believe that lighting is more than illumination—it enhances spaces, improves
                productivity, and creates the right ambience. Established in 2013, we have become a
                trusted entity and pioneered the industry by providing optimum quality products.
              </motion.p>
              <motion.div
                className="mt-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-amber-600 font-semibold hover:text-amber-500 transition-colors group"
                >
                  Learn More About Us{" "}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>

            {/* Sectors grid */}
            <div>
              <div className="grid grid-cols-3 gap-4">
                {sectors.map((sector, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-200 cursor-default"
                  >
                    <span className="text-3xl">{sector.icon}</span>
                    <span className="text-gray-700 text-xs font-semibold text-center">{sector.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Key values */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Zap, label: "Energy Efficient" },
                  { icon: ShieldCheck, label: "Quality Assured" },
                  { icon: Leaf, label: "Sustainable" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-2 p-3 bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg border border-amber-100"
                  >
                    <item.icon className="w-5 h-5 text-amber-500 shrink-0" />
                    <span className="text-gray-700 text-xs font-semibold">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── FEATURED PRODUCTS ───── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeading
              label="Our Products"
              title="Featured Solutions"
              subtitle="A curated selection from our wide portfolio of energy-efficient lighting products."
              align="left"
            />
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 whitespace-nowrap group"
              >
                View All Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── WHY CHOOSE US ───── */}
      <section className="py-20 lg:py-28 bg-gray-950 relative overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <SectionHeading
              label="Why Choose Us"
              title="The Surya Advantage"
              subtitle="We combine quality, innovation, and customer focus to deliver electrical solutions that truly stand out."
              light
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whyChoose.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="flex items-center gap-3 p-4 bg-gray-900/60 border border-gray-800 hover:border-amber-500/40 rounded-xl transition-colors duration-200 group"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-gray-300 text-sm font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── BRANDS ───── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Brands We Carry"
            title="Trusted Brand Partners"
            subtitle="We deal with India's top electrical and lighting brands to ensure you always get the best."
          />

          <div className="mt-12 space-y-8">
            {Object.entries(brands).map(([category, brandList], ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.15 }}
              >
                <h3 className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-4 text-center">
                  {category}
                </h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {brandList.map((brand, bi) => (
                    <motion.span
                      key={bi}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: bi * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="px-5 py-2 bg-gray-50 border border-gray-200 hover:border-amber-300 hover:bg-amber-50 text-gray-700 font-semibold text-sm rounded-full transition-all duration-200 cursor-default shadow-sm"
                    >
                      {brand}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── CTA BANNER ───── */}
      <section className="py-16 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/10"
              style={{
                width: Math.random() * 200 + 100,
                height: Math.random() * 200 + 100,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: Math.random() * 3 + 4, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </div>
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6">
          <motion.h2
            className="text-3xl sm:text-4xl font-black text-white mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Ready to Light Up Your Project?
          </motion.h2>
          <motion.p
            className="text-white/90 text-base sm:text-lg mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Get in touch with our experts for customized lighting solutions and competitive quotes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-amber-600 font-bold rounded-full shadow-xl hover:scale-105 transition-transform duration-200 text-sm sm:text-base"
            >
              Get In Touch <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
