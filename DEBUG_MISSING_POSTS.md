# 🔍 Debugging: Why Can't I See All My Blog Posts?

## What You Should See Now

When you visit **http://localhost:3000/blog**, you should now see a **blue debug box** at the top that shows:

- Total posts fetched
- Filtered posts (after search)
- Featured posts count
- Regular posts count and titles
- Expandable detailed post data

## Common Reasons Posts Don't Appear

### ❌ Reason 1: Posts Don't Have Slugs

**The Query Requires:**
```groq
defined(slug.current)
```

**How to Fix:**
1. Go to Sanity Studio: http://localhost:3333
2. Click on each post
3. Find the **"Slug"** field
4. If empty, click **"Generate"** button
5. Click **"Publish"**

### ❌ Reason 2: Posts Are Still Drafts

**The Query Filters Out:**
```groq
!(_id in path("drafts.**"))
```

**How to Fix:**
1. Go to Sanity Studio: http://localhost:3333
2. Look for posts with "Draft" status (yellow/orange badge)
3. Open each draft post
4. Fill in all required fields
5. Click **"Publish"** button (converts from draft to published)

### ❌ Reason 3: All Posts Are Marked as Featured

**The Display Logic:**
- If a post has `featured: true`, it appears in the **big card at top**
- If a post has `featured: false` or no featured field, it appears in the **grid below**

**How to Fix:**
1. Go to Sanity Studio: http://localhost:3333
2. Open each post
3. Find the **"Featured"** toggle switch
4. **Turn OFF** "Featured" for all posts except ONE
5. Keep ONE post as featured (the hero/main post)
6. Click **"Publish"** for each post

### ❌ Reason 4: Posts Missing Required Fields

Posts need these fields to display properly:
- ✅ Title (required)
- ✅ Slug (required - must click "Generate")
- ✅ Excerpt (recommended)
- ✅ Main Image (recommended)
- ✅ Author (recommended)
- ✅ Category (recommended)
- ✅ Published At (auto-filled for new posts)

## 🔧 Step-by-Step Fix

### Check Your 3 Posts:

#### Post 1: "AI is the future"
1. Open in Sanity Studio
2. Check **"Slug"** field → Should show "ai"
3. Check **"Published at"** → Should have a date
4. Check **"Featured"** toggle → Turn ON (this will be your hero post)
5. Publish

#### Post 2: "Sanity Blog Test"  
1. Open in Sanity Studio
2. Check **"Slug"** field → Click "Generate" if empty
3. Check **"Published at"** → Add today's date if empty
4. Check **"Featured"** toggle → Turn OFF
5. Publish

#### Post 3: "New Blog"
1. Open in Sanity Studio
2. Check if it says **"Draft"** → Need to publish it
3. Check **"Slug"** field → Should show "test"
4. Check **"Published at"** → Add today's date if empty
5. Check **"Featured"** toggle → Turn OFF
6. Add **Category** if missing
7. Publish

## 🎯 Expected Result

After fixing all posts, you should see:

### On http://localhost:3000/blog:
- ✅ **1 Large Featured Post** at the top (e.g., "AI is the future")
- ✅ **2 Regular Posts** in the grid below (e.g., "Sanity Blog Test" and "New Blog")

### In the Debug Box:
```
• Total posts fetched: 3
• Filtered posts (after search): 3
• Featured posts: 1 (AI is the future)
• Regular posts: 2
  → Sanity Blog Test, New Blog
```

## 🐛 Still Having Issues?

### 1. Check the Debug Box
Look at the blue debug box on the blog page:
- If "Total posts fetched: 0" → Posts aren't published or don't have slugs
- If "Total posts fetched: 3" but "Regular posts: 0" → All posts are marked as featured
- If "Filtered posts" is less than "Total posts" → Search is filtering them out (clear search box)

### 2. Check Browser Console
1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Look for logs:
   - "Fetched posts: X" → How many posts were fetched
   - Array of post objects → See the actual data

### 3. Check Sanity Debug Page
Visit: **http://localhost:3000/sanity-debug**

Look for:
- Posts with "Published: Not set" → Need to add publish dates
- Posts with "Slug: No slug" → Need to generate slugs
- Posts with ID starting with "drafts." → Need to publish them

### 4. Verify in Sanity Studio
1. Go to: http://localhost:3333
2. Click **"Post"** in left sidebar
3. You should see all 3 posts listed
4. Each should have:
   - Green "Published" badge (not "Draft")
   - A slug visible in the list
   - An image thumbnail (if you added one)

## 🚀 Quick Fix Checklist

For EACH post in Sanity Studio:

- [ ] Has a **Slug** (click "Generate" if empty)
- [ ] Has **"Published at"** date set
- [ ] Shows **"Published"** status (not "Draft")
- [ ] Has **"Featured"** toggle set correctly:
  - [ ] ONE post: Featured = ON
  - [ ] Other posts: Featured = OFF
- [ ] Has **Title**
- [ ] Has **Excerpt** (recommended)
- [ ] Has **Main Image** (recommended)
- [ ] Has **Author** selected
- [ ] Has **Category** selected

Then click **"Publish"** and refresh your blog page!

## 💡 Understanding the Display Logic

```javascript
const featuredPost = filteredPosts.find((post) => post.featured);
const regularPosts = filteredPosts.filter((post) => !post.featured);
```

- **Featured Post** = The ONE post with `featured: true` → Shows as large card at top
- **Regular Posts** = All posts with `featured: false` or no featured field → Show in grid

If you mark ALL posts as featured, only ONE will show (the first one found), and the grid will be empty!

---

After following these steps, refresh your blog page and you should see all your posts! 🎉
