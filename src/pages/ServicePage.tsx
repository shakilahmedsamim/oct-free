import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';
import { CheckCircle2, AlertCircle, ArrowRight, ChevronRight, HelpCircle, X, Shield, Zap, BarChart3, Star } from 'lucide-react';
import { getPageBySlug, PageData } from '../lib/cms';
import { SEO } from '../components/SEO';
import { Layout } from '../components/Layout';

export const ServicePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<PageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPage = async () => {
      if (slug) {
        const data = await getPageBySlug(slug);
        setPage(data);
      }
      setLoading(false);
    };
    loadPage();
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

  if (!page) {
    return (
      <Layout>
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-neutral-500 mb-8">The service you're looking for doesn't exist or has been moved.</p>
          <Link to="/" className="bg-emerald-500 text-white px-6 py-3 rounded-full font-bold">Return Home</Link>
        </div>
      </Layout>
    );
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": page.title,
    "description": page.description,
    "provider": {
      "@type": "LocalBusiness",
      "name": "Premium Service Engine",
      "telephone": "+8801843752280"
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": window.location.href
    }
  };

  const faqSchema = page.faq ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": page.faq.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  } : null;

  return (
    <Layout>
      <SEO 
        title={page.metaTitle || page.title}
        description={page.metaDescription || page.description}
        url={window.location.href}
        schema={[schema, faqSchema].filter(Boolean)}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full">
              {page.serviceType}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-neutral-900 to-neutral-500 dark:from-white dark:to-neutral-500">
              {page.heroTitle}
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              {page.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href="#contact" className="w-full sm:w-auto bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                {page.heroCTAPrimary} <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="w-full sm:w-auto px-8 py-4 rounded-full font-bold border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
                {page.heroCTASecondary}
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all">
              <div className="flex items-center gap-2 text-sm font-bold"><Shield size={16} /> Google Partner Certified</div>
              <div className="flex items-center gap-2 text-sm font-bold"><Zap size={16} /> Setup in 48 Hours</div>
              <div className="flex items-center gap-2 text-sm font-bold"><CheckCircle2 size={16} /> CRM Integrated</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                <AlertCircle size={24} />
              </div>
              <h2 className="text-4xl font-bold mb-6">{page.problemTitle}</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                {page.problemBody}
              </p>
              <div className="space-y-4">
                {page.painPoints?.map((point, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                    <X className="text-red-500 mt-1 flex-shrink-0" size={18} />
                    <span className="text-sm font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-12 rounded-[3rem] bg-emerald-500 text-white shadow-xl shadow-emerald-500/20 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <CheckCircle2 size={200} />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/20 text-white rounded-2xl flex items-center justify-center mb-6">
                  <CheckCircle2 size={24} />
                </div>
                <h2 className="text-4xl font-bold mb-6">{page.solutionTitle}</h2>
                <p className="text-xl text-white/90 leading-relaxed">
                  {page.solutionBody}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{page.stepsTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {page.steps?.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold shadow-lg">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-4 mt-2">{step.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{page.benefitsTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {page.benefits?.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                  <BarChart3 size={24} />
                </div>
                <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{page.comparisonTitle}</h2>
          </div>
          <div className="overflow-hidden rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-900">
                  <th className="p-6 font-bold border-b border-neutral-200 dark:border-neutral-800">Without Tracking</th>
                  <th className="p-6 font-bold border-b border-neutral-200 dark:border-neutral-800 text-emerald-500">With Tracking</th>
                </tr>
              </thead>
              <tbody>
                {page.comparison?.without.map((item, i) => (
                  <tr key={i} className="border-b border-neutral-100 dark:border-neutral-800 last:border-0">
                    <td className="p-6 text-sm text-neutral-500 flex items-center gap-3">
                      <X size={16} className="text-red-500 flex-shrink-0" /> {item}
                    </td>
                    <td className="p-6 text-sm font-medium flex items-center gap-3">
                      <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" /> {page.comparison.with[i]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-24 bg-emerald-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {page.stats?.map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-6xl font-black mb-2">{stat.value}</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-widest opacity-80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {page.testimonials?.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-10 rounded-[2.5rem] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm"
              >
                <div className="flex gap-1 text-emerald-500 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-xl italic mb-8 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-neutral-200 dark:bg-neutral-800"></div>
                  <div>
                    <div className="font-bold">{t.author}</div>
                    <div className="text-sm text-neutral-500">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">{page.useCasesTitle}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.useCases?.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-sm font-bold flex items-center gap-3">
                <ChevronRight className="text-emerald-500" size={16} />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reading Frame Content */}
      <section className="py-24 border-t border-neutral-200 dark:border-neutral-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg dark:prose-invert prose-emerald max-w-none">
            <ReactMarkdown>{page.body}</ReactMarkdown>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {page.faq && page.faq.length > 0 && (
        <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {page.faq.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
                >
                  <h3 className="text-lg font-bold flex items-center gap-3 mb-4">
                    <HelpCircle className="text-emerald-500" size={20} />
                    {item.question}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 pl-8 leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[4rem] bg-neutral-900 text-white p-12 md:p-24 overflow-hidden text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent"></div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter">
                {page.finalCTATitle}
              </h2>
              <p className="text-xl text-neutral-400 mb-12 max-w-2xl mx-auto">
                {page.finalCTABody}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="#contact-form" className="w-full sm:w-auto bg-emerald-500 text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform">
                  {page.finalCTAPrimary}
                </a>
                <a href="#" className="w-full sm:w-auto px-10 py-5 rounded-full font-bold text-lg border border-white/20 hover:bg-white/10 transition-colors">
                  {page.finalCTASecondary}
                </a>
              </div>
              <p className="text-sm text-emerald-500 font-bold tracking-widest uppercase">
                {page.urgencyLine}
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
