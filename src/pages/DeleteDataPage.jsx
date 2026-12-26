import React, { useState } from "react";
import SEO from "../components/SEO";

import { motion } from "framer-motion";
import {
  Database,
  CheckCircle,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PORTAL_API_URL } from "../config/portalApi";

const DATA_TYPES = [
  { id: "analytics", label: "Study analytics & performance history" },
  { id: "activity", label: "Question attempts & session logs" },
  { id: "bookmarks", label: "Bookmarks and saved items" },
  { id: "support", label: "Support chat history" },
  { id: "notifications", label: "Notification preferences & history" },
];

export default function DeleteDataPage() {
  const [formData, setFormData] = useState({
    email: "",
    reason: "",
    types: [],
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const toggleType = (id) => {
    setFormData((p) => ({
      ...p,
      types: p.types.includes(id)
        ? p.types.filter((t) => t !== id)
        : [...p.types, id],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.types.length === 0) {
      setErrorMsg("Please select at least one data type to delete.");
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
            type: "data",
            email: formData.email,
            reason: formData.reason,
            dataTypes: formData.types,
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
      <SEO title="Delete Data" canonical="https://www.heqasolutions.com/delete-data" />
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Database className="w-12 h-12 text-orange-400 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white">
              Delete Your Data
            </h1>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Request deletion of specific data associated with your HEQA
              Solutions account while keeping your account active.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Info banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-2xl p-6 mb-10"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" />
              <div>
                <h2 className="text-lg font-heading font-bold text-blue-700 dark:text-blue-400 mb-2">
                  Data-only deletion
                </h2>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  This request deletes specific data types while your account
                  remains active. If you want to delete your account entirely,
                  use the{" "}
                  <a href="/delete-account" className="underline font-semibold">
                    Delete Account
                  </a>{" "}
                  page.
                </p>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mt-3">
                  Selected data will be permanently deleted within{" "}
                  <strong>30 days</strong> of your confirmed request.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Retained data notice */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 mb-10"
          >
            <h2 className="text-lg font-heading font-bold text-slate-800 dark:text-slate-200 mb-3">
              What cannot be deleted without closing your account
            </h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                • Your profile (name, email, specialty) — required to keep the
                account active
              </li>
              <li>
                • Anonymised aggregated statistics that cannot be linked back to
                you
              </li>
              <li>
                • Transaction records required by financial regulations (up to 5
                years)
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
                We've received your data deletion request. You'll receive a
                confirmation email shortly. The selected data will be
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
                Submit Data Deletion Request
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
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                  Select data to delete <span className="text-red-500">*</span>
                </label>
                <div className="space-y-3">
                  {DATA_TYPES.map((dt) => (
                    <label
                      key={dt.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        formData.types.includes(dt.id)
                          ? "border-orange-400 bg-orange-50 dark:bg-orange-950/20 dark:border-orange-600"
                          : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.types.includes(dt.id)}
                        onChange={() => toggleType(dt.id)}
                        className="w-4 h-4 accent-orange-500"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        {dt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  Reason (optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us why you want this data deleted..."
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, reason: e.target.value }))
                  }
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition resize-none"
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
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white font-semibold rounded-xl transition-colors"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing…
                  </>
                ) : (
                  <>
                    <Database className="w-4 h-4" /> Submit Data Deletion
                    Request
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
