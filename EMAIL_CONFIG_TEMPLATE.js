// ============================================
// CONTACT FORM EMAIL CONFIGURATION
// ============================================
// Copy the appropriate section below and paste it into:
// app/api/contact/route.ts (lines 7-23)

// ============================================
// OPTION 1: RESEND (RECOMMENDED)
// ============================================
// 1. Sign up at: https://resend.com (FREE)
// 2. Get your API key from dashboard
// 3. Copy this config and update with your details:

// const EMAIL_CONFIG = {
//   RESEND_API_KEY: 're_YOUR_ACTUAL_API_KEY_HERE',
//   RESEND_FROM_EMAIL: 'contact@yourdomain.com',
//   TO_EMAIL: 'info@yourbusiness.com',
//   SUBJECT_PREFIX: '[Website Contact]',
// };

// const EMAIL_SERVICE: 'resend' | 'smtp' = 'resend';

// ============================================
// OPTION 2: GMAIL SMTP (ALTERNATIVE)
// ============================================
// 1. Enable 2FA on Google Account
// 2. Create App Password: https://myaccount.google.com/apppasswords
// 3. Install nodemailer: npm install nodemailer @types/nodemailer
// 4. Uncomment SMTP code in route.ts (lines 122-142)
// 5. Copy this config and update with your details:

// const EMAIL_CONFIG = {
//   SMTP_HOST: 'smtp.gmail.com',
//   SMTP_PORT: 587,
//   SMTP_USER: 'your-email@gmail.com',
//   SMTP_PASS: 'your-16-character-app-password',
//   TO_EMAIL: 'info@yourbusiness.com',
//   SUBJECT_PREFIX: '[Website Contact]',
// };

// const EMAIL_SERVICE: 'resend' | 'smtp' = 'smtp';

// ============================================
// IMPORTANT REMINDERS
// ============================================
// 1. Replace ALL placeholder values with your actual credentials
// 2. TO_EMAIL is where you'll receive contact form submissions
// 3. For Gmail: Use app password, NOT your regular password
// 4. Test locally before deploying to production
// 5. For production: Move credentials to .env.local file

// ============================================
// PRODUCTION SETUP (RECOMMENDED)
// ============================================
// Create a .env.local file with:

/*
EMAIL_SERVICE=resend
RESEND_API_KEY=re_your_key_here
RESEND_FROM_EMAIL=contact@yourdomain.com
CONTACT_TO_EMAIL=info@yourbusiness.com
EMAIL_SUBJECT_PREFIX=[Website Contact]
*/

// Then the config becomes:
// const EMAIL_CONFIG = {
//   RESEND_API_KEY: process.env.RESEND_API_KEY || '',
//   RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || '',
//   TO_EMAIL: process.env.CONTACT_TO_EMAIL || '',
//   SUBJECT_PREFIX: process.env.EMAIL_SUBJECT_PREFIX || '[Website Contact]',
// };

// const EMAIL_SERVICE: 'resend' | 'smtp' = (process.env.EMAIL_SERVICE as 'resend' | 'smtp') || 'resend';

// ============================================
// TESTING YOUR SETUP
// ============================================
// 1. Save your changes to app/api/contact/route.ts
// 2. Run: npm run dev
// 3. Visit: http://localhost:3000/contact
// 4. Submit a test message
// 5. Check your email (and spam folder)
// 6. Success! You're ready to go! 🎉

// ============================================
// NEED HELP?
// ============================================
// Full guides available:
// - START_HERE_CONTACT_FORM.md (Quick start)
// - CONTACT_FORM_README.md (Complete overview)
// - CONTACT_FORM_SETUP.md (Detailed setup)
// - CONTACT_FORM_CHECKLIST.md (Step-by-step)
