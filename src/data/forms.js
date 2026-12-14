// Web3Forms access key used by the contact form and newsletter sign-up.
// It is a public key by design (it only lets forms send to Lampstand's inbox).
// Override it with VITE_WEB3FORMS_KEY in Vercel if it ever changes.
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || 'ad47d394-2473-4fcf-a515-ffc286f2abf7'
