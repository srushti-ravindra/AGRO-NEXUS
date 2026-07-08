import { motion } from "framer-motion";

export default function ReportCard({
  title,
  icon,
  children,
  gradient = "from-green-50 to-emerald-50",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bg-gradient-to-br ${gradient} dark:from-slate-800 dark:to-slate-700 backdrop-blur-xl shadow-xl rounded-2xl p-6 border border-slate-200 dark:border-slate-600 hover:shadow-2xl transition-all duration-300`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">{icon}</div>
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          {title}
        </h3>
      </div>
      <div className="space-y-3">{children}</div>
    </motion.div>
  );
}

export function InfoRow({
  label,
  value,
  valueColor = "text-slate-800 dark:text-slate-100",
}) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-slate-200 dark:border-slate-600 last:border-0">
      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
        {label}
      </span>
      <span className={`text-base font-semibold ${valueColor}`}>{value}</span>
    </div>
  );
}

export function ListItem({ text, type = "default" }) {
  const icons = {
    default: "•",
    check: "✓",
    alert: "⚠",
    info: "ℹ",
  };

  const colors = {
    default: "text-slate-700 dark:text-slate-300",
    check: "text-green-600 dark:text-green-400",
    alert: "text-amber-600 dark:text-amber-400",
    info: "text-blue-600 dark:text-blue-400",
  };

  return (
    <div className="flex items-start gap-2">
      <span className={`font-bold ${colors[type]}`}>{icons[type]}</span>
      <span className="text-sm text-slate-700 dark:text-slate-300 flex-1">
        {text}
      </span>
    </div>
  );
}
