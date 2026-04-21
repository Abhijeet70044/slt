import { motion } from "framer-motion";
import { Target, Eye, Zap, ShieldCheck, Leaf, HeartHandshake } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { brands } from "../data/products";

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    color: "from-amber-500 to-orange-500",
    glow: "shadow-amber-500/30",
    text: "To provide innovative, reliable and energy-efficient electrical solutions that enhance environments while contributing to sustainability and cost-effectiveness. To build long-term relationships with our customers through trust and reliability.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    color: "from-blue-500 to-indigo-500",
    glow: "shadow-blue-500/30",
    text: "To become a trusted and preferred electrical solutions provider by delivering quality products, excellent service and continuous innovation that meets industry standards while maintaining competitive pricing.",
  },
];

const commitments = [
  { icon: Zap, label: "Innovation", text: "Continuously pushing boundaries with technology-driven products." },
  { icon: ShieldCheck, label: "Reliability", text: "Products that work when you need them, every time." },
  { icon: Leaf, label: "Sustainability", text: "Energy-efficient solutions that reduce your carbon footprint." },
  { icon: HeartHandshake, label: "Customer First", text: "Long-term relationships built on trust and excellent service." },
];

const productRange = [
  "LED Panel Lights",
  "LED Downlights",
  "LED Bulbs and Tube Lights",
  "Decorative & Architectural Lighting",
  "Commercial Lighting Solutions",
  "Outdoor & Landscape Lighting",
  "Industrial & High Bay Lights",
  "Flood Lights & Street Lights",
  "Track Lights & Spot Lights",
  "Customized Lighting Solutions",
  "Wires and Cables",
  "Fans",
];

const timeline = [
  { year: "2013", title: "Founded", desc: "Surya Lighting AV & UV Technologies was established in Delhi." },
  { year: "2015", title: "Expansion", desc: "Expanded product range to include industrial and commercial solutions." },
  { year: "2018", title: "Brand Growth", desc: "Partnered with 10+ premium national and international brands." },
  { year: "2021", title: "Digital Leap", desc: "Embraced smart lighting and IoT-enabled solutions." },
  { year: "2024", title: "Today", desc: "5000+ satisfied clients and 10,000+ successful projects." },
];

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* ───── HERO ───── */}
      <section className="relative pt-32 pb-20 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-amber-500/5 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Company Profile
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              Surya Lighting
            </span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            A dynamic and customer-focused electrical solutions company dedicated to providing innovative &
            smart lighting solutions, energy-efficient and high productive electrical items since 2013.
          </motion.p>
        </div>
      </section>

      {/* ───── WHO WE ARE ───── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading
                label="Who We Are"
                title="Trusted Since 2013"
                align="left"
              />
              <div className="mt-6 space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                <p>
                  <strong className="text-gray-900">Surya Lighting AV & UV Technologies</strong> is a dynamic and
                  customer-focused electrical solutions company dedicated to providing innovative & smart lighting
                  solutions, energy-efficient and high productive electrical items for residential, commercial,
                  infrastructural and industrial applications.
                </p>
                <p>
                  With a strong commitment to quality, reliability, and customer satisfaction, Surya Lighting AV
                  & UV Technologies has established itself as a trusted name in the electrical industry.
                </p>
                <p>
                  We believe that lighting is more than illumination — it enhances spaces, improves productivity,
                  and creates the right ambience. Established in the year 2013, we have become a trusted entity
                  and pioneered the industry by providing optimum quality products.
                </p>
                <p>
                  With a focus on technology, design and performance, we continuously work to deliver electrical
                  solutions that combine efficiency with aesthetic appeal.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-amber-400 via-orange-400 to-transparent" />
              <div className="space-y-8 pl-14">
                {timeline.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="relative"
                  >
                    <div className="absolute -left-[42px] w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-white shadow-lg shadow-amber-500/30 flex items-center justify-center" />
                    <span className="text-amber-500 text-xs font-bold tracking-wider">{item.year}</span>
                    <h4 className="text-gray-900 font-bold text-base mt-0.5">{item.title}</h4>
                    <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── PRODUCT RANGE ───── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Portfolio"
            title="Complete Product Range"
            subtitle="We cover a wide range to deliver high efficiency, long life and energy savings, making them suitable for both small installations and large-scale projects."
          />
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {productRange.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2.5 p-3.5 bg-white border border-gray-100 rounded-xl hover:border-amber-200 hover:shadow-md hover:shadow-amber-50 transition-all duration-200 group"
              >
                <div className="w-2 h-2 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shrink-0 group-hover:scale-125 transition-transform" />
                <span className="text-gray-700 text-sm font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── MISSION & VISION ───── */}
      <section className="py-20 lg:py-28 bg-gray-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Purpose"
            title="Mission & Vision"
            light
          />
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {missionVision.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`p-8 rounded-2xl bg-gray-900 border border-gray-800 hover:border-gray-700 shadow-xl ${item.glow} transition-all duration-300`}
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg mb-5`}
                >
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── COMMITMENT ───── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Commitment"
            title="What Drives Us"
            subtitle="At Surya Lighting AV & UV Technologies, we are committed to delivering electrical solutions that combine performance, durability, and modern design."
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {commitments.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white hover:border-amber-200 hover:shadow-lg hover:shadow-amber-50 transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-500/10 rounded-full mb-4">
                  <item.icon className="w-6 h-6 text-amber-500" />
                </div>
                <h4 className="text-gray-900 font-bold mb-2">{item.label}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── BRANDS ───── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Brands We Cater"
            title="Our Brand Partners"
            subtitle="We represent only the most trusted names in the Indian electrical industry."
          />
          <div className="mt-12 space-y-10">
            {Object.entries(brands).map(([category, brandList], ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: ci * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <h3 className="text-gray-900 font-bold text-lg">{category}</h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-amber-200 to-transparent" />
                </div>
                <div className="flex flex-wrap gap-3">
                  {brandList.map((brand, bi) => (
                    <motion.span
                      key={bi}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: bi * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="px-5 py-2.5 bg-white border-2 border-gray-100 hover:border-amber-300 hover:bg-amber-50 text-gray-800 font-semibold text-sm rounded-xl transition-all duration-200 cursor-default shadow-sm"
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
    </div>
  );
}
