import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import farmerImage from "../assets/farmer.png";

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-green-50 to-white dark:from-slate-800 dark:to-slate-900 pt-24">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold tracking-tight text-slate-800 dark:text-slate-100"
            >
              AI-Powered Agriculture
              <span className="block text-green-600 dark:text-green-400 mt-2">
                Intelligence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed"
            >
              Disease detection, NDVI analysis, pest prediction, and fertilizer
              guidance powered by machine learning.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/disease"
                className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300 font-semibold inline-block"
              >
                Try Disease Detection
              </Link>
              <Link
                to="/dashboard"
                className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 dark:text-slate-200 transition duration-300 font-semibold inline-block"
              >
                Explore Dashboard
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Side - Farmer Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ scale: 1.03 }}
            className="h-[600px] md:h-[750px] relative flex items-center justify-center md:justify-start"
          >
            <img
              src={farmerImage}
              alt="Farmer with agriculture technology"
              className="w-full h-full object-contain drop-shadow-2xl scale-[1.4] md:scale-[1.7]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
