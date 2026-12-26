import React, { useState } from "react";
import SEO from "../components/SEO";

import { motion } from "framer-motion";
import {
  Trash2,
  CheckCircle,
  AlertCircle,
  Loader2,
  Mail,
  ShieldAlert,
} from "lucide-react";
import { PORTAL_API_URL } from "../config/portalApi";

export default function DeleteAccountPage() {
  const [formData, setFormData] = useState({
    email: "",
    reason: "",
    confirm: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.confirm !== "DELETE") {
      setErrorMsg("Please type DELETE exactly to confirm.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch(
        `${PORTAL_API_URL}/api/deletion-request`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "account",
            email: formData.email,
            reason: formData.reason,
          }),
        },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(data.error || `Server error (${res.status})`);
      setStatus("success");
    } catch (err) {
      setErrorMsg(err.message || "Failed to submit. Please email us directly.");
      setStatus("error");
    }
  };

  return (
    <>
      <SEO title="Delete Account" canonical="https://www.heqasolutions.com/delete-account" />
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white">
              Delete Your Account
            </h1>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              You can permanently delete your HEQA Solutions account and all
              associated data at any time. This action is irreversible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* What gets deleted */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-10"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-heading font-bold text-red-700 dark:text-red-400 mb-3">
                  What will be deleted
                </h2>
                <ul className="space-y-1.5 text-sm text-red-700 dark:text-red-300">
                  <li>
                    ✕ Your account profile (name, email, phone number,
                    specialty)
                  </li>
                  <li>
                    ✕ All study history, practice session results, and
                    performance analytics
                  </li>
                  <li>
                    ✕ Your study streak, leaderboard position, and progress data
                  </li>
                  <li>✕ Saved bookmarks and custom notes</li>
                  <li>✕ Support chat history</li>
                  <li>✕ Subscription and payment records</li>
                </ul>
                <p className="mt-4 text-sm text-red-600 dark:text-red-400 font-medium">
                  All data is permanently deleted within{" "}
                  <strong>30 days</strong> of your confirmed request. This
                  cannot be undone.
                </p>
              </div>
            </div>
          </motion.div>

          {/* What is kept */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 mb-10"
          >
            <h2 className="text-lg font-heading font-bold text-slate-800 dark:text-slate-200 mb-3">
              What is retained
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                • Anonymised, aggregated analytics that cannot be linked back to
                you (e.g. platform-wide question difficulty statistics)
              </li>
              <li>
                • Transaction records required by applicable financial
                regulations for up to 5 years
              </li>
            </ul>
          </motion.div>

          {/* Form or Success */}
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white mb-3">
                Request Received
              </h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                We've received your account deletion request. You'll receive a
                confirmation email shortly. Your account and all data will be
                permanently deleted within <strong>30 days</strong>.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <h2 className="text-2xl font-heading font-bold text-slate-900 dark:text-white">
                Submit Deletion Request
              </h2>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Account Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Reason for deletion (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Let us know why you're leaving..."
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, reason: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Type{" "}
                  <span className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-red-600 dark:text-red-400">
                    DELETE
                  </span>{" "}
                  to confirm <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="DELETE"
                  value={formData.confirm}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, confirm: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-500 transition font-mono"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white font-semibold rounded-xl transition-colors"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing…
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" /> Submit Deletion Request
                  </>
                )}
              </button>

              <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                Prefer to contact us directly?{" "}
                <a
                  href="mailto:info@heqasolutions.com"
                  className="text-primary-600 dark:text-primary-400 hover:underline font-medium"
                >
                  info@heqasolutions.com
                </a>
              </p>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
