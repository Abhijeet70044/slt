import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  Phone,
  Mail,
  Share2,
  Tag,
  Info,
  Sliders,
} from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white pt-20">
        <div className="text-center">
          <div className="text-6xl mb-4">💡</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h2>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <Link
            to="/products"
            className="px-6 py-3 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition-colors"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* ───── BREADCRUMB ───── */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-amber-500 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </div>
        </div>
      </div>

      {/* ───── PRODUCT DETAIL ───── */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <button
                onClick={() => navigate(-1)}
                className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-gray-700 hover:text-amber-600 text-sm font-medium px-3 py-2 rounded-full shadow-md transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-gray-200 aspect-square bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {product.badge && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  {product.badge}
                </div>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col gap-6"
            >
              {/* Category & Title */}
              <div>
                <span className="inline-flex items-center gap-1.5 text-amber-500 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Tag className="w-3.5 h-3.5" /> {product.category}
                </span>
                <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Short description */}
              <p className="text-gray-600 text-base leading-relaxed border-l-4 border-amber-400 pl-4">
                {product.shortDescription}
              </p>

              {/* Description */}
              <div>
                <h3 className="flex items-center gap-2 text-gray-900 font-semibold mb-3">
                  <Info className="w-4 h-4 text-amber-500" /> Overview
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="flex items-center gap-2 text-gray-900 font-semibold mb-3">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" /> Key Features
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {product.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:9716547040"
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full shadow-lg shadow-amber-500/30 hover:shadow-amber-500/60 hover:scale-105 transition-all duration-200 text-sm"
                >
                  <Phone className="w-4 h-4" /> Call for Quote
                </a>
                <a
                  href="mailto:Sales@suryalightinguv.com"
                  className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white font-bold rounded-full hover:bg-gray-800 transition-colors text-sm"
                >
                  <Mail className="w-4 h-4" /> Email Enquiry
                </a>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors text-sm"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* ───── SPECIFICATIONS TABLE ───── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-16"
          >
            <h2 className="flex items-center gap-2 text-gray-900 font-black text-2xl mb-6">
              <Sliders className="w-6 h-6 text-amber-500" /> Technical Specifications
            </h2>
            <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
              <table className="w-full">
                <tbody>
                  {Object.entries(product.specifications).map(([key, value], i) => (
                    <tr
                      key={i}
                      className={`${i % 2 === 0 ? "bg-white" : "bg-gray-50"} border-b border-gray-100 last:border-0`}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-gray-700 w-1/3">{key}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── RELATED PRODUCTS ───── */}
      {related.length > 0 && (
        <section className="py-14 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───── CONTACT PROMPT ───── */}
      <section className="py-12 bg-gradient-to-r from-amber-500 to-orange-500">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h3 className="text-2xl font-black text-white mb-3">Interested in This Product?</h3>
          <p className="text-white/90 text-sm mb-6">
            Contact our team for pricing, bulk orders, and custom specifications.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:9716547040"
              className="flex items-center gap-2 px-8 py-3 bg-white text-amber-600 font-bold rounded-full hover:scale-105 transition-transform shadow-lg text-sm"
            >
              <Phone className="w-4 h-4" /> +91 97165 47040
            </a>
            <a
              href="mailto:Sales@suryalightinguv.com"
              className="flex items-center gap-2 px-8 py-3 bg-white/20 backdrop-blur-sm text-white font-bold rounded-full border border-white/30 hover:bg-white/30 transition-colors text-sm"
            >
              <Mail className="w-4 h-4" /> Email Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
