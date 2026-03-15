import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { Calendar, ArrowLeft } from 'lucide-react';
import { getBlogPostBySlug, BlogData } from '../lib/cms';
import { SEO } from '../components/SEO';
import { Layout } from '../components/Layout';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPost = async () => {
      if (slug) {
        const data = await getBlogPostBySlug(slug);
        setPost(data);
      }
      setLoading(false);
    };
    loadPost();
  }, [slug]);

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
        </div>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-emerald-500 font-bold">Back to Blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO 
        title={post.title}
        description={post.description}
        image={post.image}
        url={window.location.href}
        type="article"
      />

      <article className="pt-24 pb-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-emerald-500 mb-8 transition-colors">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
            
            <div className="flex items-center gap-2 text-sm text-neutral-500 mb-6">
              <Calendar size={16} />
              {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
              {post.title}
            </h1>
            
            <p className="text-xl text-neutral-500 mb-12 leading-relaxed italic border-l-4 border-emerald-500 pl-6">
              {post.description}
            </p>

            {post.image && (
              <div className="rounded-[2rem] overflow-hidden mb-12 shadow-2xl">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <div className="prose prose-lg dark:prose-invert prose-emerald max-w-none">
              <ReactMarkdown>{post.body}</ReactMarkdown>
            </div>
          </motion.div>
        </div>
      </article>
    </Layout>
  );
};
