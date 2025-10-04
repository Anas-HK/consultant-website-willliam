# 🚀 Deployment Guide - Contact Form

## Platform Compatibility

Your contact form will work on these platforms, but with different approaches:

---

## ✅ **VERCEL (Recommended - Zero Config)** ⭐

### Status: **Fully Compatible - No Changes Needed!**

**Why Vercel is Perfect:**
- ✅ Built for Next.js (created by the same team)
- ✅ API routes automatically become serverless functions
- ✅ Zero configuration required
- ✅ Free tier: 100GB bandwidth, unlimited API requests
- ✅ Environment variables built-in
- ✅ Best performance for Next.js apps

### Setup on Vercel:

1. **Deploy your site:**
   ```bash
   # Install Vercel CLI (optional)
   npm i -g vercel
   
   # Deploy
   vercel
   ```
   
   Or push to GitHub and connect at https://vercel.com

2. **Add environment variables:**
   - Go to: Project Settings → Environment Variables
   - Add your email credentials:
     ```
     RESEND_API_KEY=re_your_key_here
     RESEND_FROM_EMAIL=contact@yourdomain.com
     CONTACT_TO_EMAIL=info@yourbusiness.com
     EMAIL_SERVICE=resend
     ```

3. **Redeploy** (if you added env vars after first deploy)

4. **Test the form** on your live site

**That's it!** ✅ Your contact form will work perfectly.

---

## ⚠️ **CLOUDFLARE PAGES (Static)**

### Status: **Requires Modification**

If you deployed Next.js as a **static export** (`next export`), API routes don't work because there's no server.

### Solution A: Use Cloudflare Pages Functions (Recommended)

Cloudflare Pages supports serverless functions! You need to restructure:

**Steps:**

1. **Build with Next.js on Cloudflare Pages adapter:**
   ```bash
   npm install @cloudflare/next-on-pages
   ```
   
2. **Or manually create Cloudflare function:**
   Create `functions/api/contact.ts`:
   ```typescript
   export async function onRequestPost(context) {
     try {
       const body = await context.request.json();
       
       // Email sending logic here
       const response = await fetch('https://api.resend.com/emails', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json',
           'Authorization': `Bearer ${context.env.RESEND_API_KEY}`,
         },
         body: JSON.stringify({
           from: context.env.RESEND_FROM_EMAIL,
           to: context.env.CONTACT_TO_EMAIL,
           subject: `[Website Contact] ${body.name}`,
           html: `
             <h2>New Contact Form Submission</h2>
             <p><strong>Name:</strong> ${body.name}</p>
             <p><strong>Email:</strong> ${body.email}</p>
             <p><strong>Message:</strong> ${body.message}</p>
           `,
         }),
       });
       
       return new Response(JSON.stringify({ success: true }), {
         headers: { 'Content-Type': 'application/json' },
       });
     } catch (error) {
       return new Response(JSON.stringify({ error: 'Failed' }), {
         status: 500,
         headers: { 'Content-Type': 'application/json' },
       });
     }
   }
   ```

3. **Add environment variables in Cloudflare:**
   - Dashboard → Pages → Your site → Settings → Environment Variables

### Solution B: Use Third-Party Form Service (Easiest for Static)

**Option 1: Formspree (Recommended for Static)** 🌟
- Free tier: 50 submissions/month
- Just change form action
- No backend needed

**Setup:**
1. Sign up at https://formspree.io
2. Create a form and get the endpoint
3. Update contact form to use Formspree

**Option 2: Web3Forms**
- Free tier: 250 submissions/month
- Simple API
- Works client-side

**Option 3: EmailJS**
- Free tier: 200 emails/month
- Fully client-side
- No backend needed

---

## 🎯 **RECOMMENDED APPROACH BY PLATFORM**

### For Vercel Deployment:
```
✅ USE: Current setup (API routes)
📝 Action needed: Just add environment variables
⏱️ Setup time: 2 minutes
```

### For Cloudflare Pages:
```
Option A: Use Cloudflare Functions
📝 Action needed: Adapt API route for Cloudflare
⏱️ Setup time: 15 minutes

Option B: Use Formspree (easier)
📝 Action needed: Change form to use Formspree
⏱️ Setup time: 5 minutes
```

---

## 🔧 Quick Check: What Did You Deploy?

### Check your deployment type:

**Vercel Deployment:**
```bash
# Look for these in your build logs:
✓ Building API Routes
✓ Generating serverless functions
```
✅ **Your contact form will work!**

**Static Export (Output: 'export'):**
```bash
# Look for this in next.config.js:
output: 'export'
```
⚠️ **Need modification** (API routes disabled)

---

## 🎬 Let Me Check Your Setup

Want me to check your `next.config.js` to see your deployment type?

Let me read it:
