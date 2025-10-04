"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiCalendar,
  FiClock,
  FiArrowRight,
  FiTrendingUp,
  FiSearch,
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

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const posts = await client.fetch<BlogPost[]>(`*[_type == "post"]{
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
        readTime
      }`);
      setBlogPosts(posts);
    };

    fetchPosts();
  }, []);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      (post.title || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.excerpt || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (post.tags || []).some((tag) =>
        (tag.title || "").toLowerCase().includes(searchTerm.toLowerCase()),
      );
    return matchesSearch;
  });

  const featuredPost = filteredPosts.find((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      {/* Header */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-[10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Insights &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Innovation
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Explore our latest thinking, case studies, and research on AI and
              business transformation.
            </p>

            {/* Search Bar */}
            <div className="max-w-md mx-auto">
              <div className="relative">
                <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search insights..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Featured Post */}
          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mb-16"
            >
              <Link
                href={`/blog/${featuredPost.slug?.current || featuredPost._id}`}
              >
                <div className="relative group bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer">
                  <div className="grid md:grid-cols-2 gap-0">
                    {/* Image */}
                    <div className="relative h-64 md:h-full overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                      <img
                        src={
                          featuredPost.mainImage?.asset?.url ||
                          "/placeholder.jpg"
                        }
                        alt={featuredPost.title || ""}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {featuredPost.stats && (
                        <div className="absolute bottom-6 left-6 z-20">
                          <div className="bg-white/10 backdrop-blur-md rounded-lg px-4 py-2">
                            <p className="text-white text-2xl font-bold">
                              {featuredPost.stats.growth}
                            </p>
                            <p className="text-white/80 text-sm">
                              {featuredPost.stats.impact}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-8 md:p-12">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-500/20 text-blue-400">
                          {featuredPost.category?.title || "Featured"}
                        </span>
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-500/20 text-purple-400">
                          Featured
                        </span>
                      </div>

                      <h2 className="font-bold text-2xl md:text-3xl text-white mb-4">
                        {featuredPost.title}
                      </h2>

                      <p className="text-gray-300 mb-6 text-lg">
                        {featuredPost.excerpt}
                      </p>

                      {/* Author */}
                      {featuredPost.author && (
                        <div className="flex items-center gap-3 mb-6">
                          {featuredPost.author.image?.asset?.url && (
                            <img
                              src={featuredPost.author.image.asset.url}
                              alt={featuredPost.author.name || ""}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          )}
                          <div>
                            <p className="font-medium text-white">
                              {featuredPost.author.name || "Anonymous"}
                            </p>
                            <p className="text-sm text-gray-400">
                              {featuredPost.author.role || ""}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          {featuredPost.publishedAt && (
                            <span className="flex items-center gap-1">
                              <FiCalendar className="w-4 h-4" />
                              {new Date(
                                featuredPost.publishedAt,
                              ).toLocaleDateString()}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <FiClock className="w-4 h-4" />
                            {featuredPost.readTime}
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white group-hover:shadow-lg transition-all duration-300">
                          Read Article
                          <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <motion.article
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/blog/${post.slug?.current || post._id}`}>
                  <div className="group bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer h-full">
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
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/80 text-white backdrop-blur-sm">
                          {post.category?.title || "Article"}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="font-semibold text-xl text-white mb-3 line-clamp-2">
                        {post.title}
                      </h3>

                      <p className="text-gray-300 mb-4 line-clamp-3">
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
                            <p className="text-sm font-medium text-white">
                              {post.author.name || "Anonymous"}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Stats */}
                      {post.stats && (
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1">
                            <FiTrendingUp className="text-blue-400" />
                            <span className="font-semibold text-white">
                              {post.stats.growth}
                            </span>
                          </div>
                          <span className="text-sm text-gray-400">
                            {post.stats.impact}
                          </span>
                        </div>
                      )}

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {(post.tags || []).slice(0, 3).map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-white/5 text-gray-300 text-xs rounded-md"
                          >
                            <FiTag className="w-3 h-3" />
                            {tag.title}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                          {post.publishedAt && (
                            <span>
                              {new Date(post.publishedAt).toLocaleDateString()}
                            </span>
                          )}
                          {post.publishedAt && post.readTime && <span>•</span>}
                          {post.readTime && <span>{post.readTime}</span>}
                        </div>

                        <div className="text-blue-400 group-hover:text-blue-300 font-medium text-sm flex items-center gap-1">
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

          {/* No Results */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-xl text-gray-300 mb-4">
                No insights found matching your criteria.
              </p>
              <button
                onClick={() => setSearchTerm("")}
                className="px-6 py-3 rounded-full font-medium bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transition-all"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
