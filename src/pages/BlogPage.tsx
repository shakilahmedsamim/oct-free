import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';
import { getAllBlogPosts, BlogData } from '../lib/cms';
import { SEO } from '../components/SEO';
import { Layout } from '../components/Layout';

export const BlogPage: React.FC = () => {
  const [posts, setPosts] = useState<BlogData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      const data = await getAllBlogPosts();
      setPosts(data);
      setLoading(false);
    };
    loadPosts();
  }, []);

  return (
    <Layout>
      <SEO 
        title="Blog"
        description="Insights, guides, and news from the Premium Service Engine team."
        url={window.location.href}
      />

      <section className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Our Blog</h1>
            <p className="text-xl text-neutral-500 max-w-2xl mx-auto">
              Deep dives into marketing technology, SEO strategies, and business growth.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group flex flex-col bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden hover:shadow-xl transition-all"
                >
                  <Link to={`/blog/${post.slug}`} className="block aspect-video overflow-hidden">
                    <img 
                      src={post.image || `https://picsum.photos/seed/${post.slug}/800/450`} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-xs text-neutral-500 mb-4">
                      <Calendar size={14} />
                      {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <h2 className="text-2xl font-bold mb-4 group-hover:text-emerald-500 transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-neutral-500 mb-6 line-clamp-3">
                      {post.description}
                    </p>
                    <div className="mt-auto">
                      <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-bold text-emerald-500 group-hover:gap-3 transition-all">
                        Read More <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};
