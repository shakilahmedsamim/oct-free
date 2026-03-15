import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEO } from '../components/SEO';

export const ThankYouPage: React.FC = () => {
  return (
    <Layout>
      <SEO title="Thank You" description="Thank you for contacting us." url={window.location.href} />
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-emerald-500 text-white rounded-full flex items-center justify-center mb-8 shadow-xl shadow-emerald-500/20"
        >
          <CheckCircle2 size={40} />
        </motion.div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">Message Received!</h1>
        <p className="text-xl text-neutral-500 max-w-md mx-auto mb-10">
          Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
        >
          <ArrowLeft size={18} /> Return to Homepage
        </Link>
      </div>
    </Layout>
  );
};
