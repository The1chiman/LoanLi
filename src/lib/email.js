import emailjs from '@emailjs/browser'

const env = import.meta.env

// One EmailJS template serves every notice, which fits the free plan.
export function sendNotice(email, title, message) {
  if (!env.VITE_EMAILJS_SERVICE_ID || !env.VITE_EMAILJS_NOTICE_TEMPLATE_ID) return Promise.resolve()
  return emailjs.send(
    env.VITE_EMAILJS_SERVICE_ID,
    env.VITE_EMAILJS_NOTICE_TEMPLATE_ID,
    { to_email: email, title, message }, // no names or amounts: email isn't private storage
    { publicKey: env.VITE_EMAILJS_PUBLIC_KEY },
  )
}
