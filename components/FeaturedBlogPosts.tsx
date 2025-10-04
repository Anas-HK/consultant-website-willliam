"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiArrowRight,
  FiTrendingUp,
  FiTag,
} from "react-icons/fi";
import { client } from "@/sanity/client";

interface BlogPost {
  _id: string;
  slug?: { current?: string };
  title?: string;
  excerpt?: string;
  mainImage?: {
    asset?: {
      url?: string;
    };
  };
  publishedAt?: string;
  author?: {
    name?: string;
    image?: {
      asset?: {
        url?: string;
      };
    };
    role?: string;
  };
  featured?: boolean;
  stats?: {
    growth?: string;
    impact?: string;
  };
  tags?: { title?: string }[];
  category?: {
    title?: string;
  };
  readTime?: string;
}

export default function FeaturedBlogPosts() {
  const [featuredPosts, setFeaturedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedPosts = async () => {
      try {
        const posts = await client.fetch<BlogPost[]>(
          `*[_type == "post" && featured == true && !(_id in path("drafts.**")) && defined(slug.current)]{
            _id,
            slug,
            title,
            excerpt,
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
            featured,
            stats,
            "tags": tags[]->{title},
            "category": category->{title},
            readTime,
            _createdAt
          } | order(coalesce(publishedAt, _createdAt) desc)[0...3]`
        );
        setFeaturedPosts(posts);
      } catch (error) {
        console.error("Error fetching featured posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Insights
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Loading our latest thinking...
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (featuredPosts.length === 0) {
    return null; // Don't show the section if there are no featured posts
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-green to-blue-600">
              Insights
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our latest thinking on AI, business transformation, and strategic innovation.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPosts.map((post, index) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug?.current || post._id}`}>
                <div className="group bg-white dark:bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-primary-green dark:hover:border-white/20 transition-all duration-300 cursor-pointer h-full shadow-sm hover:shadow-xl">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.mainImage?.asset?.url || "/placeholder.jpg"}
                      alt={post.title || ""}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-green text-white backdrop-blur-sm">
                        {post.category?.title || "Article"}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-3 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Author */}
                    {post.author && (
                      <div className="flex items-center gap-3 mb-4">
                        {post.author.image?.asset?.url && (
                          <img
                            src={post.author.image.asset.url}
                            alt={post.author.name || ""}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        )}
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {post.author.name || "Anonymous"}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Stats */}
                    {post.stats && (
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-1">
                          <FiTrendingUp className="text-primary-green" />
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {post.stats.growth}
                          </span>
                        </div>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {post.stats.impact}
                        </span>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(post.tags || []).slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 text-xs rounded-md"
                        >
                          <FiTag className="w-3 h-3" />
                          {tag.title}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-white/10">
                      <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                        {post.publishedAt && (
                          <span>
                            {new Date(post.publishedAt).toLocaleDateString()}
                          </span>
                        )}
                        {post.publishedAt && post.readTime && <span>•</span>}
                        {post.readTime && <span>{post.readTime}</span>}
                      </div>

                      <div className="text-primary-green group-hover:text-blue-600 font-medium text-sm flex items-center gap-1">
                        Read
                        <FiArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* View All Blog Posts CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-green hover:bg-blue-700 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg transform hover:scale-105"
          >
            View All Insights
            <FiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
