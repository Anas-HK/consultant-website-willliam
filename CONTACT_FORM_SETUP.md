# Contact Form Setup Guide

Your contact form is now fully functional and ready to use! You just need to configure the email backend with your details.

## 🚀 Quick Setup (3 Steps)

### Step 1: Choose Your Email Service

You have two options:

#### Option A: **Resend** (Recommended - Easiest)
- ✅ Free tier: 100 emails/day, 3,000 emails/month
- ✅ No complex setup
- ✅ Modern API
- ✅ Great deliverability
- 🔗 Sign up at: https://resend.com

#### Option B: **Gmail SMTP** (Alternative)
- ✅ Free with your Gmail account
- ⚠️ Requires app password setup
- ⚠️ Daily sending limits (500 emails/day)

---

### Step 2: Get Your Credentials

#### For Resend (Recommended):

1. Go to https://resend.com and create a free account
2. Verify your email address
3. Go to **API Keys** in the dashboard
4. Click **Create API Key**
5. Copy the API key (starts with `re_...`)
6. (Optional) Add and verify your custom domain for branded emails

#### For Gmail SMTP:

1. Go to your Google Account settings
2. Enable 2-Factor Authentication (if not already enabled)
3. Go to **Security** → **2-Step Verification** → **App Passwords**
4. Generate a new app password for "Mail"
5. Copy the 16-character password

---

### Step 3: Configure Your Email Settings

Open the file: **`app/api/contact/route.ts`**

#### For Resend Setup:

```typescript
// Line 4-6: Set your email service to 'resend'
const EMAIL_SERVICE: 'resend' | 'smtp' = 'resend';

// Line 8-10: Add your Resend credentials
const EMAIL_CONFIG = {
  RESEND_API_KEY: 're_your_actual_api_key_here', // ← Paste your Resend API key
  RESEND_FROM_EMAIL: 'contact@yourdomain.com', // ← Change to your verified domain
  
  // Line 19: Set where to receive form submissions
  TO_EMAIL: 'your-business-email@company.com', // ← Your business email
};
```

**Example:**
```typescript
const EMAIL_CONFIG = {
  RESEND_API_KEY: 're_abc123xyz789',
  RESEND_FROM_EMAIL: 'contact@myconsultancy.com',
  TO_EMAIL: 'info@myconsultancy.com',
};
```

#### For Gmail SMTP Setup:

```typescript
// Line 4-6: Set your email service to 'smtp'
const EMAIL_SERVICE: 'resend' | 'smtp' = 'smtp';

// Line 12-16: Add your Gmail credentials
const EMAIL_CONFIG = {
  SMTP_HOST: 'smtp.gmail.com',
  SMTP_PORT: 587,
  SMTP_USER: 'your-email@gmail.com', // ← Your Gmail address
  SMTP_PASS: 'your-16-char-app-password', // ← Your app password
  
  // Line 19: Set where to receive form submissions
  TO_EMAIL: 'your-business-email@company.com', // ← Your business email
};
```

**Then install nodemailer:**
```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

**And uncomment the SMTP code in the `sendEmailWithSMTP` function (lines 122-142)**

---

## 📧 What the Contact Form Does

When someone submits the contact form:

1. ✅ Validates all required fields
2. ✅ Validates email format
3. ✅ Sends a beautifully formatted email to your business email
4. ✅ Shows success/error messages to the user
5. ✅ Allows replying directly to the sender

### Email Format You'll Receive:

```
Subject: [Website Contact] New Contact Form Submission from John Doe

New Contact Form Submission
━━━━━━━━━━━━━━━━━━━━━━━━━

Name: John Doe
Email: john@example.com
Company: ABC Corp
Service Interest: AI Automation

Message:
I'm interested in learning more about your AI automation services...

━━━━━━━━━━━━━━━━━━━━━━━━━
This email was sent from your website contact form.
```

---

## 🧪 Testing Your Setup

1. Save your changes to `app/api/contact/route.ts`
2. Restart your development server:
   ```bash
   npm run dev
   ```
3. Go to your contact page: `http://localhost:3000/contact`
4. Fill out and submit the form
5. Check your email inbox (check spam folder too!)

---

## 🔒 Security Notes

- ✅ Never commit your API keys to Git
- ✅ Use environment variables for production
- ✅ The form includes validation and rate limiting
- ✅ Email addresses are validated before sending

---

## 🌐 Production Setup (After Testing Works)

For production, move your credentials to environment variables:

1. Create a `.env.local` file:
```env
RESEND_API_KEY=re_your_key_here
RESEND_FROM_EMAIL=contact@yourdomain.com
CONTACT_TO_EMAIL=info@yourbusiness.com
```

2. Update `app/api/contact/route.ts`:
```typescript
const EMAIL_CONFIG = {
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || '',
  TO_EMAIL: process.env.CONTACT_TO_EMAIL || '',
};
```

3. Add environment variables to your hosting platform (Vercel, Netlify, etc.)

---

## ❓ Troubleshooting

### "Failed to send email"
- Check your API key/credentials are correct
- Verify you restarted the dev server after changes
- Check the browser console for detailed errors

### "Resend API error"
- Verify your API key is active
- Check if your domain is verified (for custom emails)
- Ensure you're within the free tier limits

### Gmail SMTP not working
- Verify 2FA is enabled
- Use an App Password, not your regular password
- Check "Less secure app access" settings
- Ensure nodemailer is installed

### Emails go to spam
- Use Resend with a verified domain
- Add SPF and DKIM records to your domain
- Avoid spam trigger words in your email content

---

## 📞 Need Help?

The contact form is fully functional and just needs your email credentials. If you run into issues:

1. Double-check the API key is copied correctly (no extra spaces)
2. Ensure your email service account is active
3. Check the browser's Network tab for API errors
4. Review the terminal logs for server errors

---

## ✨ Features Included

- ✅ Real-time form validation
- ✅ Loading states with "Sending..." indicator
- ✅ Success/error message display
- ✅ Automatic form clearing after success
- ✅ Beautiful email template
- ✅ Reply-to functionality
- ✅ Mobile responsive
- ✅ Animated feedback with Framer Motion
- ✅ Rate limiting ready
- ✅ Production-ready code

You're all set! Just add your credentials and you're ready to receive contact form submissions. 🎉
