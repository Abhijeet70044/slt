import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-gray-950 flex flex-col items-center justify-center"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(245,158,11,0.15) 0%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Logo animation */}
      <motion.div
        className="relative flex flex-col items-center gap-6"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "backOut" }}
      >
        {/* Icon with rays */}
        <div className="relative">
          {/* Rotating rays */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute inset-0 flex items-center justify-center"
              style={{ rotate: i * 45 }}
              animate={{ rotate: i * 45 + 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <div
                className="absolute bg-gradient-to-t from-amber-400/0 via-amber-400/60 to-amber-400/0 rounded-full"
                style={{
                  width: "2px",
                  height: "60px",
                  top: "-50px",
                }}
              />
            </motion.div>
          ))}

          {/* Main icon */}
          <motion.div
            className="relative w-24 h-24 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center shadow-2xl shadow-amber-500/50"
            animate={{
              boxShadow: [
                "0 0 30px rgba(245,158,11,0.4)",
                "0 0 60px rgba(245,158,11,0.7)",
                "0 0 30px rgba(245,158,11,0.4)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap className="w-10 h-10 text-white fill-white" />
          </motion.div>
        </div>

        {/* Company name */}
        <div className="text-center">
          <motion.h1
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Surya Lighting
          </motion.h1>
          <motion.p
            className="text-amber-400 text-sm sm:text-base font-medium tracking-widest uppercase mt-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            AV & UV Technologies
          </motion.p>
        </div>

        {/* Progress bar */}
        <motion.div
          className="w-56 h-0.5 bg-gray-800 rounded-full overflow-hidden mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ delay: 0.6, duration: 1.4, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.p
          className="text-gray-500 text-xs tracking-widest uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Illuminating Excellence
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
