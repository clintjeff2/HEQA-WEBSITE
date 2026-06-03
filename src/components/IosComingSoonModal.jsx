import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Apple } from "lucide-react";

export default function IosComingSoonModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-[101] px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Top gradient bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-primary-500 via-gold-400 to-primary-600" />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8 text-center">
                {/* Icon */}
                <div className="relative inline-flex mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-slate-900 dark:bg-slate-800 flex items-center justify-center shadow-xl">
                    <Apple className="w-10 h-10 text-white" />
                  </div>
                  <motion.div
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold-400 flex items-center justify-center shadow-lg"
                  >
                    <Clock className="w-4 h-4 text-white" />
                  </motion.div>
                </div>

                {/* Countdown Badge */}
                <div className="inline-flex items-center gap-2 bg-gold-50 dark:bg-gold-900/20 border border-gold-200 dark:border-gold-800 text-gold-700 dark:text-gold-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
                  <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                  Coming in 7 Days
                </div>

                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-3">
                  iOS Version Almost Here!
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6 text-sm">
                  We're putting the final polish on the iOS app and it will be live on the App Store very soon. In the meantime, the Android version is available for download right now!
                </p>

                {/* Progress bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2">
                    <span>Build Progress</span>
                    <span>92%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "92%" }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                      className="h-full rounded-full bg-gradient-to-r from-primary-500 to-gold-400"
                    />
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://expo.dev/artifacts/eas/5Debno89rhtcjoGvBoHsxz.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="block w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white py-3.5 rounded-2xl font-bold text-sm transition-all shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:-translate-y-0.5"
                >
                  Download Android Now Instead →
                </a>

                <p className="text-xs text-slate-400 dark:text-slate-500 mt-4">
                  iOS drop in approx. 7 days 🍎
                </p>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
