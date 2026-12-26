/**
 * Base URL of the admin portal, whose public API receives the website's forms
 * (waiting list, account deletion, data deletion).
 *
 * Falls back to production so a build without VITE_PORTAL_API_URL can never
 * post a form to "undefined/api/...". Set the variable only to point a local
 * build at another portal.
 */
export const PORTAL_API_URL = (
  import.meta.env.VITE_PORTAL_API_URL || "https://admins.heqasolutions.com"
).replace(/\/+$/, "");
