# 🔐 Cloudflare Pages - Environment Variables Setup

## After Your Build Succeeds, Add These:

### 📍 Location:
Cloudflare Dashboard → Pages → Your Site → Settings → Environment Variables

---

## ✅ Required Variables

Copy and paste these, then fill in your actual values:

### Variable 1: RESEND_API_KEY
```
Name: RESEND_API_KEY
Value: re_your_actual_api_key_here
```
**Get it from:** https://resend.com/api-keys

---

### Variable 2: RESEND_FROM_EMAIL
```
Name: RESEND_FROM_EMAIL  
Value: contact@yourdomain.com
```
**Note:** Use `onboarding@resend.dev` for testing, or your verified domain

---

### Variable 3: CONTACT_TO_EMAIL
```
Name: CONTACT_TO_EMAIL
Value: info@yourbusiness.com
```
**This is where you'll receive contact form submissions**

---

### Variable 4: EMAIL_SERVICE
```
Name: EMAIL_SERVICE
Value: resend
```
**Keep this as `resend` - don't change to `smtp`**

---

## 📸 Visual Guide

1. Go to **Cloudflare Dashboard**
2. Click **Pages** in sidebar
3. Select **your website**
4. Click **Settings** tab
5. Click **Environment Variables**
6. Click **Add variable**
7. Enter **Name** and **Value**
8. Click **Save**
9. Repeat for all 4 variables
10. **Redeploy** your site (or push new commit)

---

## ⚡ Quick Copy-Paste Template

Replace the values with your actual credentials:

```
RESEND_API_KEY=re_abc123xyz789
RESEND_FROM_EMAIL=contact@yourdomain.com
CONTACT_TO_EMAIL=info@yourbusiness.com
EMAIL_SERVICE=resend
```

---

## 🔒 Security Note

- ✅ These are encrypted in Cloudflare
- ✅ Not visible in your code
- ✅ Only accessible at runtime
- ✅ Never commit API keys to Git

---

## 🧪 Testing

After adding environment variables:

1. **Redeploy** (or push a new commit)
2. Go to your site's `/contact` page
3. Fill out the form
4. Submit
5. Check your email! 📧

---

## ❓ Troubleshooting

### "Build succeeded but form not working"
- Check all 4 variables are set correctly
- Verify Resend API key is valid
- Check browser console for errors

### "Invalid API key error"
- Verify you copied the full API key
- No extra spaces at beginning/end
- API key starts with `re_`

### "Emails not arriving"
- Check spam folder
- Verify `CONTACT_TO_EMAIL` is correct
- Log into Resend dashboard to check logs

---

## ✅ Checklist

- [ ] Build succeeded on Cloudflare
- [ ] Added RESEND_API_KEY
- [ ] Added RESEND_FROM_EMAIL  
- [ ] Added CONTACT_TO_EMAIL
- [ ] Added EMAIL_SERVICE
- [ ] Redeployed site
- [ ] Tested contact form
- [ ] Received test email

---

## 🎉 Done!

Once you add these variables and redeploy, your contact form will be fully functional on Cloudflare Pages!
