# 🔧 Troubleshooting: Blog Posts Not Appearing

## ✅ What I Fixed

### 1. **Disabled CDN Caching** 
**File**: `sanity/client.ts`

**Problem**: `useCdn: true` was caching old content, preventing new posts from showing up immediately.

**Solution**: Changed to `useCdn: false` for development (you'll see new posts instantly).

```typescript
useCdn: false, // Now you see new content immediately!
```

### 2. **Added Post Ordering**
**File**: `app/blog/page.tsx`

**Problem**: Posts weren't ordered, so newest posts might appear at the bottom.

**Solution**: Added `| order(publishedAt desc)` to show newest posts first.

### 3. **Added Debug Logging**
Added `console.log` to see exactly what posts are being fetched.

### 4. **Updated API Version**
Changed from `2023-05-03` to `2024-10-05` for latest features.

---

## 🔍 Debug Your Sanity Content

I created a debug page to help you see exactly what's in your Sanity CMS:

### Visit: **http://localhost:3000/sanity-debug**

This page will show you:
- ✅ All blog posts (with creation dates, slugs, authors)
- ✅ All authors
- ✅ All categories  
- ✅ All tags
- ✅ Connection status
- ✅ CDN status

---

## 📋 Checklist: Why Posts Might Not Appear

### 1. **Is the post PUBLISHED?**
- [ ] In Sanity Studio, click the post
- [ ] Look for a green "Published" badge at the top
- [ ] If it says "Draft", click **"Publish"** button

### 2. **Does the post have a publishedAt date?**
- [ ] Open the post in Sanity Studio
- [ ] Scroll to "Published At" field
- [ ] Make sure a date is set
- [ ] If empty, set it to today and republish

### 3. **Does the post have a slug?**
- [ ] Check the "Slug" field in Sanity Studio
- [ ] If empty, click "Generate" next to the slug field
- [ ] Publish again

### 4. **Is Sanity Studio running?**
- [ ] Open terminal and run `npm run sanity`
- [ ] Studio should be at http://localhost:3333

### 5. **Clear your browser cache**
- [ ] Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- [ ] Or open in incognito/private window

---

## 🚀 Quick Test

1. **Check Console Logs**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Look for: `"Fetched posts: X"` 
   - This shows how many posts were fetched

2. **Visit Debug Page**
   - Go to: http://localhost:3000/sanity-debug
   - See all your Sanity content at a glance

3. **Check Sanity Studio**
   - Go to: http://localhost:3333
   - Click "Post" in sidebar
   - Verify your posts are there and PUBLISHED

---

## 🔄 Force Refresh Steps

If you still don't see new posts:

1. **Stop Next.js dev server** (Ctrl+C in terminal)
2. **Clear Next.js cache**:
   ```bash
   rm -rf .next
   ```
3. **Restart dev server**:
   ```bash
   npm run dev
   ```
4. **Hard refresh browser** (Ctrl+Shift+R)

---

## 📸 What to Check in Sanity Studio

When you open a post in Sanity Studio (http://localhost:3333), verify:

- ✅ **Status**: Green "Published" badge (not "Draft")
- ✅ **Title**: Has a title
- ✅ **Slug**: Shows a slug (e.g., "my-blog-post")
- ✅ **Published At**: Has a date set
- ✅ **Author**: Has an author selected
- ✅ **Body**: Has content

If any are missing, fill them in and click **"Publish"** again.

---

## 🎯 Expected Behavior Now

With the fixes:
1. New posts should appear **immediately** after publishing
2. Posts are **ordered by date** (newest first)
3. **Console logs** show how many posts are fetched
4. **Debug page** shows all content details

---

## 💡 Common Issues & Solutions

### Issue: "Post Not Found" when clicking article
**Solution**: Make sure the post has a slug generated

### Issue: Only seeing 1 old post
**Solution**: 
1. Check if other posts are published (not drafts)
2. Check if they have publishedAt dates
3. Visit debug page to see all posts

### Issue: Changes not appearing
**Solution**: 
1. CDN is now disabled (changes appear instantly)
2. Hard refresh browser (Ctrl+Shift+R)
3. Check console logs for fetch count

### Issue: Images not loading
**Solution**: Make sure images are uploaded in Sanity Studio and published

---

## 🔗 Useful Links

- **Debug Page**: http://localhost:3000/sanity-debug
- **Blog Page**: http://localhost:3000/blog
- **Sanity Studio**: http://localhost:3333
- **Sanity Dashboard**: https://www.sanity.io/manage/personal/project/q6mqeovz

---

## 📞 Next Steps

1. Visit http://localhost:3000/sanity-debug to see all your content
2. Check the console logs in your browser
3. Verify posts are published in Sanity Studio
4. Hard refresh your blog page

The blog should now show all your published posts! 🎉
