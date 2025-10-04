"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/client";

export default function SanityDebugPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [authors, setAuthors] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all posts
        const postsData = await client.fetch(`*[_type == "post"] | order(_createdAt desc){
          _id,
          _createdAt,
          _updatedAt,
          title,
          slug,
          publishedAt,
          featured,
          "author": author->name,
          "category": category->title,
          "tags": tags[]->title
        }`);

        // Fetch all authors
        const authorsData = await client.fetch(`*[_type == "author"]{
          _id,
          name,
          role
        }`);

        // Fetch all categories
        const categoriesData = await client.fetch(`*[_type == "category"]{
          _id,
          title
        }`);

        // Fetch all tags
        const tagsData = await client.fetch(`*[_type == "tag"]{
          _id,
          title
        }`);

        setPosts(postsData);
        setAuthors(authorsData);
        setCategories(categoriesData);
        setTags(tagsData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold mb-4">Loading Sanity Data...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white p-8">
        <h1 className="text-3xl font-bold mb-4 text-red-500">Error</h1>
        <p className="text-red-300">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">🔍 Sanity CMS Debug Panel</h1>

      <div className="mb-8 p-4 bg-blue-900/30 border border-blue-500 rounded-lg">
        <h2 className="text-xl font-semibold mb-2">Connection Info</h2>
        <p>
          <strong>Project ID:</strong> {client.config().projectId}
        </p>
        <p>
          <strong>Dataset:</strong> {client.config().dataset}
        </p>
        <p>
          <strong>API Version:</strong> {client.config().apiVersion}
        </p>
        <p>
          <strong>CDN Enabled:</strong> {client.config().useCdn ? "Yes" : "No"}
        </p>
      </div>

      {/* Posts Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">
          📝 Blog Posts ({posts.length})
        </h2>
        {posts.length === 0 ? (
          <div className="p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg">
            <p>⚠️ No posts found. Create posts in Sanity Studio.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post._id}
                className="p-4 bg-white/5 border border-white/10 rounded-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">
                      {post.title || "Untitled"}
                      {post.featured && (
                        <span className="ml-2 px-2 py-1 text-xs bg-purple-500 rounded">
                          FEATURED
                        </span>
                      )}
                    </h3>
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                      <p>
                        <strong>ID:</strong> {post._id}
                      </p>
                      <p>
                        <strong>Slug:</strong> {post.slug?.current || "No slug"}
                      </p>
                      <p>
                        <strong>Author:</strong> {post.author || "No author"}
                      </p>
                      <p>
                        <strong>Category:</strong>{" "}
                        {post.category || "No category"}
                      </p>
                      <p>
                        <strong>Created:</strong>{" "}
                        {post._createdAt
                          ? new Date(post._createdAt).toLocaleString()
                          : "N/A"}
                      </p>
                      <p>
                        <strong>Updated:</strong>{" "}
                        {post._updatedAt
                          ? new Date(post._updatedAt).toLocaleString()
                          : "N/A"}
                      </p>
                      <p>
                        <strong>Published:</strong>{" "}
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleString()
                          : "Not set"}
                      </p>
                      <p>
                        <strong>Tags:</strong>{" "}
                        {post.tags?.join(", ") || "No tags"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Authors Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">
          👤 Authors ({authors.length})
        </h2>
        {authors.length === 0 ? (
          <div className="p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg">
            <p>⚠️ No authors found. Create authors in Sanity Studio.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {authors.map((author) => (
              <div
                key={author._id}
                className="p-4 bg-white/5 border border-white/10 rounded-lg"
              >
                <p className="font-semibold">{author.name}</p>
                <p className="text-sm text-gray-400">{author.role}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Categories Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">
          🏷️ Categories ({categories.length})
        </h2>
        {categories.length === 0 ? (
          <div className="p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg">
            <p>⚠️ No categories found. Create categories in Sanity Studio.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <div
                key={category._id}
                className="px-4 py-2 bg-blue-500/20 text-blue-300 rounded-lg"
              >
                {category.title}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tags Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4">🔖 Tags ({tags.length})</h2>
        {tags.length === 0 ? (
          <div className="p-4 bg-yellow-900/30 border border-yellow-500 rounded-lg">
            <p>⚠️ No tags found. Create tags in Sanity Studio.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <div
                key={tag._id}
                className="px-3 py-1 bg-gray-700 text-gray-300 rounded-md text-sm"
              >
                {tag.title}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-8 p-6 bg-white/5 border border-white/10 rounded-lg">
        <h2 className="text-xl font-bold mb-4">🛠️ Quick Actions</h2>
        <div className="space-y-2 text-sm">
          <p>
            • <strong>Sanity Studio:</strong>{" "}
            <a
              href="http://localhost:3333"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              http://localhost:3333
            </a>
          </p>
          <p>
            • <strong>Blog Page:</strong>{" "}
            <a
              href="/blog"
              className="text-blue-400 hover:underline"
            >
              /blog
            </a>
          </p>
          <p>
            • <strong>Manage Project:</strong>{" "}
            <a
              href="https://www.sanity.io/manage/personal/project/q6mqeovz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              Sanity Dashboard
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
