import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check authentication state
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "Disease", to: "/disease" },
    { name: "Drone Analysis", to: "/drone-analysis" },
    { name: "AI Assistant", to: "/ai-chatbot" },
    { name: "Experts", to: "/professionals" },
    { name: "Policies", to: "/policies" },
    { name: "Gov Schemes", to: "/schemes" },
    // { name: "NDVI", to: "/ndvi" },
    // { name: "Pest", to: "/pest" },
    // { name: "Fertilizer", to: "/fertilizer" },
    // { name: "Weather", to: "/weather" },
    // { name: "History", to: "/history" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setIsOpen(false);
    navigate("/login");
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl font-bold tracking-tight text-green-600 dark:text-green-400 cursor-pointer flex-shrink-0"
            >
              AgroVision
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden md:flex items-center gap-10 flex-1 justify-center"
          >
            {menuItems.map((item, index) => (
              <Link key={item.name} to={item.to}>
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.05 }}
                  className="text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition duration-300 font-medium cursor-pointer"
                >
                  {item.name}
                </motion.span>
              </Link>
            ))}
            {/* History tab commented out - not implemented yet */}
            {/* {isLoggedIn && (
              <Link to="/history">
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.3 + menuItems.length * 0.05,
                  }}
                  className="text-slate-600 hover:text-green-600 transition duration-300 font-medium cursor-pointer"
                >
                  History
                </motion.span>
              </Link>
            )} */}
          </motion.div>

          {/* Desktop Auth Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="hidden md:flex items-center gap-4 flex-shrink-0"
          >
            <ThemeToggle />
            {!isLoggedIn ? (
              <>
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 text-green-600 border-2 border-green-600 rounded-xl hover:bg-green-50 transition duration-300 font-semibold"
                  >
                    Login
                  </motion.button>
                </Link>
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300 font-semibold"
                  >
                    Signup
                  </motion.button>
                </Link>
              </>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition duration-300 font-semibold"
              >
                Logout
              </motion.button>
            )}
          </motion.div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
              className="w-6 h-0.5 bg-slate-800 dark:bg-slate-200 rounded transition-all"
            />
            <motion.span
              animate={{ opacity: isOpen ? 0 : 1 }}
              className="w-6 h-0.5 bg-slate-800 dark:bg-slate-200 rounded transition-all"
            />
            <motion.span
              animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
              className="w-6 h-0.5 bg-slate-800 dark:bg-slate-200 rounded transition-all"
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 space-y-3">
                {menuItems.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.to}
                    onClick={() => setIsOpen(false)}
                  >
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="block text-slate-600 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition duration-300 font-medium py-2"
                    >
                      {item.name}
                    </motion.span>
                  </Link>
                ))}
                {/* History tab commented out - not implemented yet */}
                {/* {isLoggedIn && (
                  <Link to="/history" onClick={() => setIsOpen(false)}>
                    <motion.span
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: menuItems.length * 0.05,
                      }}
                      className="block text-slate-600 hover:text-green-600 transition duration-300 font-medium py-2"
                    >
                      History
                    </motion.span>
                  </Link>
                )} */}

                {/* Mobile Auth Buttons */}
                <div className="pt-4 pb-2">
                  <ThemeToggle />
                </div>
                {!isLoggedIn ? (
                  <div className="space-y-3 pt-4">
                    <Link to="/login" onClick={() => setIsOpen(false)}>
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: (menuItems.length + 1) * 0.05,
                        }}
                        className="w-full px-6 py-3 text-green-600 border-2 border-green-600 rounded-xl hover:bg-green-50 transition duration-300 font-semibold"
                      >
                        Login
                      </motion.button>
                    </Link>
                    <Link to="/signup" onClick={() => setIsOpen(false)}>
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: (menuItems.length + 2) * 0.05,
                        }}
                        className="w-full px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300 font-semibold"
                      >
                        Signup
                      </motion.button>
                    </Link>
                  </div>
                ) : (
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: (menuItems.length + 1) * 0.05,
                    }}
                    onClick={handleLogout}
                    className="w-full px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition duration-300 font-semibold mt-4"
                  >
                    Logout
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
