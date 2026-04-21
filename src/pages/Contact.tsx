import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    details: ["+91 97165 47040"],
    link: "tel:9716547040",
    color: "from-green-400 to-emerald-500",
    glow: "group-hover:shadow-green-500/30",
  },
  {
    icon: Mail,
    title: "Email – Sales",
    details: ["Sales@suryalightinguv.com"],
    link: "mailto:Sales@suryalightinguv.com",
    color: "from-amber-400 to-orange-500",
    glow: "group-hover:shadow-amber-500/30",
  },
  {
    icon: Mail,
    title: "Email – Admin",
    details: ["Admin@suryalightinguv.com"],
    link: "mailto:Admin@suryalightinguv.com",
    color: "from-blue-400 to-indigo-500",
    glow: "group-hover:shadow-blue-500/30",
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon – Sat: 9:00 AM – 7:00 PM", "Sunday: Closed"],
    link: null,
    color: "from-purple-400 to-violet-500",
    glow: "group-hover:shadow-purple-500/30",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ───── HERO ───── */}
      <section className="relative pt-32 pb-16 bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            className="inline-block text-amber-400 text-xs font-semibold tracking-[0.25em] uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Reach Out
          </motion.span>
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              Touch
            </span>
          </motion.h1>
          <motion.p
            className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            Have a project in mind or need a quote? Our team is ready to assist you with the best
            lighting solutions for your needs.
          </motion.p>
        </div>
      </section>

      {/* ───── CONTACT CARDS ───── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-xl ${item.glow} transition-all duration-300`}
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl mb-4 shadow-lg`}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold mb-2">{item.title}</h3>
                {item.details.map((d, di) =>
                  item.link ? (
                    <a
                      key={di}
                      href={item.link}
                      className="block text-gray-600 text-sm hover:text-amber-500 transition-colors leading-relaxed break-all"
                    >
                      {d}
                    </a>
                  ) : (
                    <p key={di} className="text-gray-600 text-sm leading-relaxed">
                      {d}
                    </p>
                  )
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FORM + MAP ───── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionHeading
                label="Send a Message"
                title="Let's Talk"
                subtitle="Fill in the form and our team will get back to you within 24 hours."
                align="left"
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-10 flex flex-col items-center gap-4 p-10 bg-green-50 border border-green-100 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-gray-900 font-black text-xl">Message Sent!</h3>
                  <p className="text-gray-600 text-sm max-w-sm">
                    Thank you for reaching out! Our team will contact you shortly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                    className="mt-2 px-6 py-2.5 bg-amber-500 text-white font-semibold rounded-full text-sm hover:bg-amber-600 transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm transition-all text-gray-700"
                    >
                      <option value="">Select a subject</option>
                      <option>Product Enquiry</option>
                      <option>Bulk Order / Project</option>
                      <option>Custom Lighting Solution</option>
                      <option>Technical Support</option>
                      <option>Partnership / Collaboration</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your requirements, project size, or any specific questions..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent text-sm transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/60 disabled:opacity-70 disabled:cursor-not-allowed hover:scale-[1.02] transition-all duration-200 text-sm"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map + Address */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="flex items-center gap-2 text-gray-900 font-black text-xl mb-4">
                  <MapPin className="w-5 h-5 text-amber-500" /> Our Location
                </h3>

                {/* Map Embed */}
                <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100 aspect-video bg-gray-100">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.406834505908!2d77.22742431508255!3d28.65357428240766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd51e7e5b2ab%3A0xf40a8e9d1f7a88f4!2sFountain%20Chowk%2C%20New%20Delhi%2C%20Delhi%20110006!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Surya Lighting Location"
                  />
                </div>

                {/* Address Card */}
                <div className="mt-5 p-5 bg-gray-50 border border-gray-100 rounded-2xl">
                  <h4 className="text-gray-900 font-bold mb-1">SURYA LIGHTING AV & UV TECHNOLOGIES</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    1933, Katra Arghara, Near Yes Bank,<br />
                    H.C. Sen Road, Fountain Chowk,<br />
                    Delhi – 110006
                  </p>
                  <p className="text-gray-400 text-xs mt-2 italic">
                    Near Gurudwara Sis Ganj / Near Yes Bank
                  </p>
                  <a
                    href="https://goo.gl/maps/7T4LAy9UAgvwrCiS8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-4 text-amber-600 hover:text-amber-500 text-sm font-semibold transition-colors"
                  >
                    <MapPin className="w-4 h-4" /> Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Quick contact */}
              <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl">
                <h4 className="flex items-center gap-2 text-gray-900 font-bold mb-4">
                  <MessageSquare className="w-4 h-4 text-amber-500" /> Quick Contact
                </h4>
                <div className="space-y-3">
                  <a
                    href="tel:9716547040"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-md shrink-0">
                      <Phone className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Call Now</p>
                      <p className="text-gray-900 font-semibold text-sm group-hover:text-amber-600 transition-colors">
                        +91 97165 47040
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:Sales@suryalightinguv.com"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-md shrink-0">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Sales Enquiry</p>
                      <p className="text-gray-900 font-semibold text-sm group-hover:text-amber-600 transition-colors break-all">
                        Sales@suryalightinguv.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="mailto:Admin@suryalightinguv.com"
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center shadow-md shrink-0">
                      <Mail className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs">Admin / General</p>
                      <p className="text-gray-900 font-semibold text-sm group-hover:text-amber-600 transition-colors break-all">
                        Admin@suryalightinguv.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
