# Update Your Contact Information

After setting up the email backend, update the contact information displayed on your contact page.

## File to Edit: `app/contact/page.tsx`

### 1. Update Email Address (Line ~265)
```typescript
<a
  href="mailto:contact@yourbusiness.com"  // ← Change this
  className="text-gray-300 hover:text-blue-400 transition-colors"
>
  contact@yourbusiness.com  // ← And this
</a>
```

**Replace with your actual business email.**

---

### 2. Update Phone Number (Line ~292)
```typescript
<a
  href="tel:+11234567890"  // ← Change this (format: +1234567890)
  className="text-gray-300 hover:text-purple-400 transition-colors"
>
  +1 (123) 456-7890  // ← And this (display format)
</a>
```

**Replace with your actual business phone number.**

---

### 3. Update Business Hours (Line ~297)
```typescript
<p className="text-sm text-gray-500 mt-1">
  Mon-Fri, 9am-6pm EST  // ← Change to your hours and timezone
</p>
```

---

### 4. Update Office Location (Line ~323)
```typescript
<p className="text-gray-300">
  Remote-first team              // ← Change if you have a physical office
  <br />
  Serving clients worldwide      // ← Update your service area
</p>
```

**Example if you have an office:**
```typescript
<p className="text-gray-300">
  123 Main Street, Suite 100
  <br />
  New York, NY 10001
</p>
```

---

### 5. Update Calendly Link (Line ~348)
```typescript
<a
  href="https://calendly.com/your-link"  // ← Change to your Calendly URL
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
>
  Book a Call
```

**Get your Calendly link from: https://calendly.com**

Or remove this section if you don't use Calendly.

---

## Quick Reference: All Contact Info to Update

| Item | Current Value | Your Value | Location (approx line) |
|------|---------------|------------|----------------------|
| Email Display | contact@yourbusiness.com | ___________ | ~268 |
| Email Link | mailto:contact@yourbusiness.com | ___________ | ~265 |
| Phone Display | +1 (123) 456-7890 | ___________ | ~295 |
| Phone Link | tel:+11234567890 | ___________ | ~292 |
| Business Hours | Mon-Fri, 9am-6pm EST | ___________ | ~297 |
| Office Location | Remote-first team | ___________ | ~323 |
| Calendly Link | https://calendly.com/your-link | ___________ | ~348 |

---

## Optional: Add Social Media Links

You can add social media links at the bottom of the contact info section:

```typescript
{/* Add after the Office location card */}
<div className="flex gap-4 justify-center pt-6">
  <a
    href="https://linkedin.com/company/yourcompany"
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
  >
    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  </a>
  <a
    href="https://twitter.com/yourcompany"
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
  >
    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
    </svg>
  </a>
</div>
```

---

## Summary

✅ Your contact form backend is fully functional
✅ Just update the displayed contact information with your real details
✅ All form submissions will be sent to the email you configured in `route.ts`

**That's it! Your contact system is complete and ready to use.** 🎉
