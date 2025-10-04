# 🎨 Sanity CMS Setup Guide - Blog Posts

## ✅ Issues Fixed

1. **Next.js 15 Params Error** - Updated the blog post page to use `React.use()` to unwrap the params Promise
2. **Blog Structure** - All schemas are properly configured

## 🚀 How to Access Sanity Studio and Create Blog Posts

### Step 1: Start Sanity Studio

Open a new terminal and run:

```bash
npm run sanity
```

This will start the Sanity Studio at **http://localhost:3333** (or another port if 3333 is taken).

### Step 2: Access Sanity Studio

1. Open your browser and go to: **http://localhost:3333**
2. You'll be prompted to log in with your Sanity account
3. If you don't have an account, you'll need to sign up at https://www.sanity.io/

### Step 3: Create Required Content (In Order)

#### 📝 3.1 Create Authors First

1. In Sanity Studio, click on **"Author"** in the left sidebar
2. Click **"Create"** or the **"+"** button
3. Fill in:
   - **Name**: Your name or author name (e.g., "John Doe")
   - **Role**: Author's role (e.g., "Senior Consultant", "AI Expert")
   - **Image**: Upload an author photo
4. Click **"Publish"**

#### 🏷️ 3.2 Create Categories

1. Click on **"Category"** in the left sidebar
2. Click **"Create"**
3. Fill in:
   - **Title**: Category name (e.g., "AI & Technology", "Business Strategy", "Case Studies")
   - **Description**: Brief description of the category
4. Click **"Publish"**

Create 3-5 categories for organizing your blog posts.

#### 🔖 3.3 Create Tags

1. Click on **"Tag"** in the left sidebar
2. Click **"Create"**
3. Fill in:
   - **Title**: Tag name (e.g., "Machine Learning", "Digital Transformation", "ROI")
4. Click **"Publish"**

Create 5-10 tags for your blog posts.

#### 📰 3.4 Create Your First Blog Post

1. Click on **"Post"** in the left sidebar
2. Click **"Create"**
3. Fill in all fields:

   **Required Fields:**
   - **Title**: Your blog post title (e.g., "How AI is Transforming Healthcare")
   - **Slug**: Click "Generate" to auto-generate from title (e.g., "how-ai-is-transforming-healthcare")
   
   **Content Fields:**
   - **Excerpt**: A short summary (2-3 sentences) that appears on the blog listing page
   - **Body**: The full article content
     - Use the toolbar to add headings, bold, italic, links, images
     - You can add multiple paragraphs and rich content
   - **Main Image**: Upload a featured image for the post
   
   **Metadata:**
   - **Published At**: Select the publish date and time
   - **Author**: Select the author you created earlier
   - **Category**: Select a category
   - **Tags**: Select one or more tags
   - **Read Time**: Estimated reading time (e.g., "5 min read", "10 min read")
   
   **Optional Fields:**
   - **Featured**: Toggle ON if you want this post to appear as the featured post (large card at top)
   - **Stats**: 
     - **Growth**: e.g., "+150%"
     - **Impact**: e.g., "Revenue Growth"

4. Click **"Publish"**

### Step 4: Create Sample Blog Posts

For best results, create at least **3-4 blog posts**:
- Mark **1 post** as "Featured" (will appear as the large card)
- Keep the others as regular posts (will appear in the grid)

## 📋 Sample Blog Post Template

Here's a template you can use:

```
Title: How AI Consulting Drives Business Growth
Slug: how-ai-consulting-drives-business-growth

Excerpt:
Discover how artificial intelligence consulting can transform your business operations, increase efficiency, and drive substantial revenue growth through data-driven insights.

Body:
[Use the rich text editor to write your content]

Category: Business Strategy
Tags: AI, Consulting, Business Growth, ROI
Author: [Select your author]
Published At: [Today's date]
Read Time: 8 min read
Featured: Yes (for your first post)

Stats:
- Growth: +200%
- Impact: Revenue Increase
```

## 🔧 Troubleshooting

### "Post Not Found" Error

This happens when there are no published posts in Sanity. Make sure to:
1. Create at least one post in Sanity Studio
2. **Click "Publish"** (not just save as draft)
3. Refresh your Next.js app

### Studio Won't Load

1. Make sure you're running `npm run sanity` 
2. Check that port 3333 is not blocked
3. Make sure you're logged into Sanity in your browser

### Changes Not Appearing

1. Posts must be **Published** (not just saved as draft)
2. Your Next.js dev server should be running (`npm run dev`)
3. Try refreshing the page or clearing browser cache

## 🌐 Sanity Studio URLs

- **Local Studio**: http://localhost:3333
- **Project ID**: q6mqeovz
- **Dataset**: production
- **Manage Project**: https://www.sanity.io/manage/personal/project/q6mqeovz

## 📱 Content Structure

```
Blog Post
├── Title (required)
├── Slug (required, auto-generated)
├── Excerpt (short summary)
├── Body (full content with rich text)
├── Main Image (featured image)
├── Published At (date/time)
├── Author (reference to Author document)
├── Category (reference to Category document)
├── Tags (array of Tag references)
├── Read Time (e.g., "5 min read")
├── Featured (boolean - shows as large card)
└── Stats (optional growth metrics)
    ├── Growth (e.g., "+150%")
    └── Impact (e.g., "Revenue Growth")
```

## 🎯 Next Steps

1. **Start Sanity Studio**: `npm run sanity`
2. **Create 1-2 Authors**
3. **Create 3-5 Categories**
4. **Create 5-10 Tags**
5. **Create Your First Blog Post** and mark it as Featured
6. **Create 2-3 More Regular Posts**
7. **Visit** http://localhost:3000/blog to see your posts!

---

**Need Help?**
- Sanity Documentation: https://www.sanity.io/docs
- Your Project Dashboard: https://www.sanity.io/manage/personal/project/q6mqeovz
