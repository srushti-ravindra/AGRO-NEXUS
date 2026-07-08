// Design System Configuration

export const colors = {
  primary: "#16A34A",
  primaryLight: "#86EFAC",
  dark: "#1E293B",
  gray: "#475569",
  background: "#F8FAFC",
  cardBg: "rgba(255, 255, 255, 0.6)",
};

export const animations = {
  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6 },
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};

export const spacing = {
  sectionPadding: "py-20 px-6",
  containerMaxWidth: "max-w-6xl mx-auto",
};

export const typography = {
  heading: "font-bold tracking-tight",
  body: "text-slate-600 leading-relaxed",
};

export const components = {
  glassCard: "bg-white/60 backdrop-blur-xl shadow-lg rounded-2xl p-6",
  btnPrimary:
    "px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition duration-300",
  btnSecondary:
    "px-6 py-3 border border-slate-300 rounded-xl hover:bg-slate-100 transition duration-300",
};
