# ✅ Contact Form Setup Checklist

Use this checklist to ensure your contact form is properly configured.

## Pre-Setup
- [ ] Read `CONTACT_FORM_SETUP.md` for detailed instructions
- [ ] Decide between Resend (recommended) or Gmail SMTP

## For Resend Setup (Recommended)
- [ ] Sign up at https://resend.com
- [ ] Verify your email address
- [ ] Create an API key from the dashboard
- [ ] (Optional) Add and verify your custom domain
- [ ] Copy your API key (starts with `re_...`)

## For Gmail SMTP Setup
- [ ] Enable 2-Factor Authentication on your Google Account
- [ ] Go to Google Account → Security → App Passwords
- [ ] Generate a new app password for "Mail"
- [ ] Copy the 16-character password
- [ ] Install nodemailer: `npm install nodemailer @types/nodemailer`
- [ ] Uncomment SMTP code in `app/api/contact/route.ts` (lines 122-142)

## Configuration
- [ ] Open `app/api/contact/route.ts`
- [ ] Update `EMAIL_SERVICE` to either 'resend' or 'smtp'
- [ ] Update `RESEND_API_KEY` with your actual key (if using Resend)
- [ ] Update `RESEND_FROM_EMAIL` with your email address
- [ ] Update `TO_EMAIL` with where you want to receive submissions
- [ ] (Optional) Update `SUBJECT_PREFIX` for email subject line

## Testing
- [ ] Save all changes
- [ ] Restart development server: `npm run dev`
- [ ] Navigate to `/contact` page
- [ ] Fill out the form with test data
- [ ] Submit the form
- [ ] Check for success message on the page
- [ ] Check your email inbox (and spam folder)
- [ ] Verify you received the test email
- [ ] Test the "Reply" function in your email client

## Production Deployment (Optional but Recommended)
- [ ] Copy `.env.local.example` to `.env.local`
- [ ] Fill in your credentials in `.env.local`
- [ ] Add `.env.local` to `.gitignore` (should already be there)
- [ ] Add environment variables to your hosting platform
- [ ] Test the form on production after deployment

## Security Check
- [ ] Confirmed API keys are not committed to Git
- [ ] Using environment variables for production
- [ ] `.env.local` is in `.gitignore`
- [ ] Tested form validation (try submitting empty fields)
- [ ] Tested email format validation

## Final Touches
- [ ] Update contact page email display: `hello@yourcompany.com`
- [ ] Update contact page phone number
- [ ] Update Calendly link (if applicable)
- [ ] Test mobile responsiveness
- [ ] Test in different browsers

---

## Quick Configuration (Copy & Paste)

### Option A: Resend (in route.ts)
```typescript
const EMAIL_CONFIG = {
  RESEND_API_KEY: 're_YOUR_ACTUAL_KEY',
  RESEND_FROM_EMAIL: 'contact@yourdomain.com',
  TO_EMAIL: 'info@yourbusiness.com',
};
const EMAIL_SERVICE: 'resend' | 'smtp' = 'resend';
```

### Option B: Gmail SMTP (in route.ts)
```typescript
const EMAIL_CONFIG = {
  SMTP_USER: 'youremail@gmail.com',
  SMTP_PASS: 'your-16-char-app-pass',
  TO_EMAIL: 'info@yourbusiness.com',
};
const EMAIL_SERVICE: 'resend' | 'smtp' = 'smtp';
```

---

## Need Help?
- 📖 Full guide: `CONTACT_FORM_SETUP.md`
- 🔧 Example config: `.env.local.example`
- 🐛 Check browser console and terminal for errors

---

**Status: Contact form is fully functional and ready to use! 🎉**
**Just add your credentials and start receiving messages.**
