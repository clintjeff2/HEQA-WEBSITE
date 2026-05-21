import React from "react";
import SEO from "../components/SEO";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield,
  Lock,
  Eye,
  Database,
  UserCheck,
  Bell,
  Trash2,
  Mail,
} from "lucide-react";

export default function PrivacyPage() {
  const lastUpdated = "May 1, 2026";

  return (
    <>
      <SEO title="Privacy Policy" description="Privacy policy and data protection for HEQA Solutions." canonical="https://www.heqasolutions.com/privacy" />
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Shield className="w-12 h-12 text-primary-400 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white">
              Privacy Policy
            </h1>
            <p className="mt-4 text-slate-400">Last updated: {lastUpdated}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-heading prose-headings:font-extrabold prose-p:leading-relaxed prose-p:text-justify prose-li:leading-relaxed">
            <p>
              HEQA Solutions (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;)
              operates the HEQA Solutions mobile application (the
              &quot;App&quot;). This Privacy Policy explains exactly what
              information we collect, why we collect it, how it is stored, and
              what rights you have over it. We are committed to full
              transparency — every item listed below reflects what is actually
              implemented in our app.
            </p>

            <h2 className="flex items-center gap-3">
              <Database className="w-6 h-6 text-primary-600 flex-shrink-0" />{" "}
              Information We Collect
            </h2>

            <h3>Information You Provide Directly</h3>
            <ul>
              <li>
                <strong>Full name</strong> — provided during registration and
                displayed in your profile and on the leaderboard.
              </li>
              <li>
                <strong>Email address</strong> — used for account creation,
                email verification, and password reset.
              </li>
              <li>
                <strong>Phone number</strong> — provided at registration and
                used to initiate Mobile Money payment for Premium subscriptions.
                We do not store your Mobile Money PIN or account balance.
              </li>
              <li>
                <strong>HND specialty</strong> — selected during registration to
                personalise the papers and courses shown to you.
              </li>
              <li>
                <strong>Support messages</strong> — text messages exchanged with
                our team via the in-app support chat.
              </li>
            </ul>

            <h3>Information Collected Automatically</h3>
            <ul>
              <li>
                <strong>Device information</strong> — device model, operating
                system version, app version, and platform (Android or iOS). This
                is used to diagnose issues and optimise the experience.
              </li>
              <li>
                <strong>Study activity</strong> — events such as viewing a
                question, attempting an answer (including whether the answer was
                correct), accessing a paper, adding or removing a bookmark, and
                starting or ending a study session. These events record a
                timestamp, the question or paper involved, and the time taken.
              </li>
              <li>
                <strong>Practice session results</strong> — for each completed
                practice or timed session: the paper attempted, number of
                questions answered correctly, incorrectly, or skipped, overall
                score, and session duration.
              </li>
              <li>
                <strong>Study streaks and progress statistics</strong> —
                aggregated from your activity to calculate your current streak,
                total questions answered, and leaderboard ranking.
              </li>
            </ul>

            <h2 className="flex items-center gap-3">
              <Eye className="w-6 h-6 text-primary-600 flex-shrink-0" /> How We
              Use Your Information
            </h2>
            <ul>
              <li>
                To create and manage your account and authenticate your
                identity.
              </li>
              <li>
                To personalise the papers, courses, and recommendations shown
                based on your HND specialty.
              </li>
              <li>
                To calculate and display your study streak, leaderboard
                position, and progress analytics.
              </li>
              <li>
                To process Premium subscription payments via MTN or Orange
                Mobile Money.
              </li>
              <li>
                To send push notifications — new paper releases for your
                specialty, solution availability alerts, and streak reminders.
                You can disable these at any time.
              </li>
              <li>
                To provide in-app customer support through the support chat.
              </li>
              <li>
                To diagnose technical issues and improve app performance using
                device and session information.
              </li>
              <li>
                To improve features and content using anonymised, aggregated
                study patterns.
              </li>
            </ul>

            <h2 className="flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary-600 flex-shrink-0" /> Data
              Storage &amp; Security
            </h2>
            <p>
              All data is stored on Google Firebase — an enterprise-grade cloud
              platform with ISO 27001 and SOC 2 certifications. Every piece of
              data transmitted between the app and our servers is encrypted
              using TLS/SSL. Access to your data is governed by strict Firestore
              Security Rules and server-side role-based access control, ensuring
              that only you and authorised HEQA administrators can read your
              records. No system is 100% immune to threats; we strongly advise
              keeping your account credentials confidential.
            </p>

            <h2 className="flex items-center gap-3">
              <UserCheck className="w-6 h-6 text-primary-600 flex-shrink-0" />{" "}
              Sharing Your Information
            </h2>
            <p>
              We <strong>do not sell, rent, or trade</strong> your personal
              data. We share limited information only with the following trusted
              service providers, strictly as needed to operate the App:
            </p>
            <ul>
              <li>
                <strong>Google Firebase / Google Cloud</strong> — cloud
                database, authentication, push notifications, and hosting.
              </li>
              <li>
                <strong>Google AdMob</strong> — for serving advertisements in
                the free tier. AdMob may use a device advertising identifier and
                anonymised signals to serve relevant ads, subject to Google's
                own privacy policy. Premium subscribers do not see ads.
              </li>
              <li>
                <strong>MTN Mobile Money / Orange Money</strong> — your phone
                number is passed to the payment processor solely to initiate the
                subscription transaction. We do not receive or store your PIN,
                balance, or full transaction history.
              </li>
            </ul>

            <h2 className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-primary-600 flex-shrink-0" />{" "}
              Notifications
            </h2>
            <p>
              We request permission to send push notifications when you first
              launch the app. Notifications are used exclusively for: new exam
              paper releases relevant to your specialty, solution availability
              alerts, study streak reminders, and important account notices. You
              can revoke notification permission at any time via your
              device&apos;s Settings &gt; Notifications, or from within the
              app&apos;s Settings screen.
            </p>

            <h2 className="flex items-center gap-3">
              <Trash2 className="w-6 h-6 text-primary-600 flex-shrink-0" /> Your
              Rights
            </h2>
            <p>You have the following rights regarding your personal data:</p>
            <ul>
              <li>
                <strong>Access</strong> — view your stored profile, analytics,
                and activity data within the app's Profile and Analytics
                screens.
              </li>
              <li>
                <strong>Correction</strong> — update your name, email,
                specialty, or phone number via the Settings screen.
              </li>
              <li>
                <strong>Deletion</strong> — you can request full account
                deletion via our{" "}
                <a
                  href="/delete-account"
                  className="underline hover:text-white/80"
                >
                  Delete Account form
                </a>{" "}
                or request removal of specific data only via our{" "}
                <a
                  href="/delete-data"
                  className="underline hover:text-white/80"
                >
                  Delete My Data form
                </a>
                . All personal data is permanently removed within 30 days of a
                confirmed deletion request.
              </li>
              <li>
                <strong>Opt-out</strong> — unsubscribe from push notifications
                at any time without affecting your access to the App.
              </li>
            </ul>

            <h2>Children&apos;s Privacy</h2>
            <p>
              HEQA Solutions is designed for university-level students aged 18
              and above. We do not knowingly collect personal data from anyone
              under the age of 13. If you believe that a child under 13 has
              created an account or provided personal information, please
              contact us immediately and we will delete the data without delay.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              The App may contain links to third-party services such as the
              Google Play Store or WhatsApp. We are not responsible for the
              privacy practices of those services and encourage you to review
              their respective privacy policies.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy when our practices change. We
              will notify you of material changes via an in-app notification or
              by updating the &quot;Last updated&quot; date at the top of this
              page. Continued use of the App after the effective date of a
              change constitutes your acceptance of the revised policy.
            </p>

            <h2 className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-primary-600 flex-shrink-0" />{" "}
              Contact Us
            </h2>
            <p>
              For any questions, data requests, or concerns about this Privacy
              Policy, please contact us:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:info@heqasolutions.com">
                  info@heqasolutions.com
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href="https://wa.me/237690055252">+237 690 055 252</a>
              </li>
              <li>
                <strong>Website:</strong>{" "}
                <a href="https://heqasolutions.com">heqasolutions.com</a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
