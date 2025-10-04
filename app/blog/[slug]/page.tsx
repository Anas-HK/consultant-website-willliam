"use client";

import React, { useEffect, useState, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiCalendar, FiClock, FiArrowLeft, FiTag } from "react-icons/fi";
import { client } from "@/sanity/client";
import { PortableText } from "@portabletext/react";

// Enable Edge Runtime for Cloudflare Pages compatibility
export const runtime = 'edge';

interface BlogPost {
  _id: string;
  slug: { current: string };
  title: string;
  excerpt: string;
  body: any[];
  mainImage?: {
    asset?: {
      url?: string;
    };
  };
  publishedAt: string;
  author?: {
    name?: string;
    image?: {
      asset?: {
        url?: string;
      };
    };
    role?: string;
  };
  tags?: { title?: string }[];
  category?: {
    title?: string;
  };
  readTime?: string;
}

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const query = `*[_type == "post" && slug.current == $slug && !(_id in path("drafts.**"))][0]{
          _id,
          slug,
          title,
          excerpt,
          body,
          mainImage{
            asset->{
              url
            }
          },
          publishedAt,
          "author": author->{
            name,
            image{
              asset->{
                url
              }
            },
            role
          },
          "tags": tags[]->{title},
          "category": category->{title},
          readTime
        }`;
        
        const result = await client.fetch<BlogPost>(query, { slug: resolvedParams.slug });
        console.log("Fetched post:", result);
        setPost(result);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
          >
            <FiArrowLeft />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  const portableTextComponents = {
    types: {
      image: ({ value }: any) => (
        <img
          src={value.asset.url}
          alt={value.alt || ""}
          className="rounded-lg my-8 w-full"
        />
      ),
    },
    block: {
      h1: ({ children }: any) => (
        <h1 className="text-4xl font-bold text-white mt-12 mb-6">{children}</h1>
      ),
      h2: ({ children }: any) => (
        <h2 className="text-3xl font-bold text-white mt-10 mb-5">{children}</h2>
      ),
      h3: ({ children }: any) => (
        <h3 className="text-2xl font-bold text-white mt-8 mb-4">{children}</h3>
      ),
      normal: ({ children }: any) => (
        <p className="text-gray-300 text-lg leading-relaxed mb-6">{children}</p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-4 border-blue-500 pl-6 py-2 my-6 italic text-gray-300 text-lg">
          {children}
        </blockquote>
      ),
    },
    marks: {
      link: ({ children, value }: any) => (
        <a
          href={value.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 underline"
        >
          {children}
        </a>
      ),
      strong: ({ children }: any) => (
        <strong className="font-bold text-white">{children}</strong>
      ),
      em: ({ children }: any) => <em className="italic">{children}</em>,
      code: ({ children }: any) => (
        <code className="bg-gray-800 text-blue-300 px-2 py-1 rounded text-sm font-mono">
          {children}
        </code>
      ),
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-[10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-6 pt-32 pb-8 relative z-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors mb-8"
        >
          <FiArrowLeft className="w-5 h-5" />
          Back to Blog
        </Link>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-6 pb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Category and Tags */}
          <div className="flex items-center gap-3 mb-6">
            {post.category && (
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-400">
                {post.category.title}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b border-white/10">
            {/* Author */}
            {post.author && (
              <div className="flex items-center gap-3">
                {post.author.image?.asset?.url && (
                  <img
                    src={post.author.image.asset.url}
                    alt={post.author.name || ""}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="font-medium text-white">
                    {post.author.name || "Anonymous"}
                  </p>
                  <p className="text-sm text-gray-400">
                    {post.author.role || ""}
                  </p>
                </div>
              </div>
            )}

            {/* Date and Read Time */}
            <div className="flex items-center gap-4 text-sm text-gray-400">
              {post.publishedAt && (
                <span className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4" />
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              )}
              {post.readTime && (
                <span className="flex items-center gap-2">
                  <FiClock className="w-4 h-4" />
                  {post.readTime}
                </span>
              )}
            </div>
          </div>

          {/* Featured Image */}
          {post.mainImage?.asset?.url && (
            <div className="mb-12 rounded-2xl overflow-hidden">
              <img
                src={post.mainImage.asset.url}
                alt={post.title}
                className="w-full h-auto object-contain max-h-[600px]"
              />
            </div>
          )}

          {/* Article Body */}
          <div className="prose prose-invert prose-lg max-w-none">
            <PortableText value={post.body} components={portableTextComponents} />
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Tags</h3>
              <div className="flex flex-wrap gap-3">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 text-gray-300 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <FiTag className="w-4 h-4" />
                    {tag.title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back to Blog CTA */}
          <div className="mt-16 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
            >
              <FiArrowLeft />
              Back to All Insights
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
