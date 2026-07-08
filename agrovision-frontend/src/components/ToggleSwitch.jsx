import { motion } from "framer-motion";

export default function ToggleSwitch({
  enabled,
  setEnabled,
  leftLabel,
  rightLabel,
}) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span
        className={`text-sm font-medium ${
          !enabled ? "text-green-600" : "text-slate-500"
        }`}
      >
        {leftLabel}
      </span>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
          enabled ? "bg-green-600" : "bg-slate-300"
        }`}
      >
        <motion.span
          layout
          className="inline-block h-6 w-6 transform rounded-full bg-white shadow-lg"
          animate={{
            x: enabled ? 36 : 4,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        />
      </button>
      <span
        className={`text-sm font-medium ${
          enabled ? "text-green-600" : "text-slate-500"
        }`}
      >
        {rightLabel}
      </span>
    </div>
  );
}
