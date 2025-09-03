// Firebase Admin helper (server). This file will attempt to initialize admin SDK only if GOOGLE_APPLICATION_CREDENTIALS
// or FIREBASE_ADMIN_CONFIG env is provided. For production, store admin credentials as Vercel secrets.
let admin;
export function initFirebaseAdmin() {
  if (admin) return admin;
  try {
    const adminSdk = require('firebase-admin');
    if (!adminSdk.apps.length) {
      // You should set process.env.FIREBASE_ADMIN_CONFIG to the JSON string or use GOOGLE_APPLICATION_CREDENTIALS in Vercel
      if (process.env.FIREBASE_ADMIN_CONFIG) {
        const cfg = JSON.parse(process.env.FIREBASE_ADMIN_CONFIG);
        adminSdk.initializeApp({
          credential: adminSdk.credential.cert(cfg)
        });
      } else if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
        adminSdk.initializeApp();
      } else {
        // Not configured - skip
        return null;
      }
    }
    admin = adminSdk;
    return admin;
  } catch (e) {
    console.warn('firebase-admin not configured or available', e.message || e);
    return null;
  }
}
