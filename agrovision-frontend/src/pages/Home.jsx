import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />

      {/* Features Section */}
      <section
        id="features"
        className="section-padding bg-white dark:bg-slate-800"
      >
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl heading text-dark dark:text-slate-100 text-center mb-12"
          >
            Powerful Features
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Disease Detection",
                description:
                  "AI-powered image analysis to detect plant diseases early",
                icon: "🌿",
              },
              {
                title: "Pest Management",
                description:
                  "Smart pest prediction and control recommendations",
                icon: "🐛",
              },
              {
                title: "NDVI Analysis",
                description: "Drone-based vegetation health monitoring",
                icon: "🛸",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card hover:shadow-xl transition duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl heading text-dark dark:text-slate-100 mb-3">
                  {feature.title}
                </h3>
                <p className="body-text dark:text-slate-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-green-600 to-green-700">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl heading text-white mb-6">
              Ready to Transform Your Farm?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Join thousands of farmers using AI to improve crop health and
              yields
            </p>
            <button className="px-8 py-4 bg-white text-green-600 rounded-xl hover:bg-green-50 transition duration-300 font-semibold text-lg">
              Start Free Trial
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
