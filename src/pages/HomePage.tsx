import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, Shield, BarChart3, Users, Star } from 'lucide-react';
import { Layout } from '../components/Layout';
import { SEO } from '../components/SEO';
import { ContactForm } from '../components/ContactForm';
import { Link } from 'react-router-dom';

export const HomePage: React.FC = () => {
  return (
    <Layout>
      <SEO 
        title="Premium Service Engine"
        description="High-performance service solutions for modern businesses. Optimized for SEO, speed, and conversions."
        url={window.location.href}
      />

      {/* Hero */}
      <section className="pt-32 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-bold tracking-tighter mb-8"
            >
              Scale Your Service <br />
              <span className="text-emerald-500">With Precision.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-neutral-500 max-w-2xl mx-auto mb-12"
            >
              We build high-performance service engines that drive real business results. From advanced tracking to SEO-optimized landing pages.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a href="#contact" className="w-full sm:w-auto bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Start Project <ArrowRight size={18} />
              </a>
              <Link to="/offline-conversion-tracking" className="w-full sm:w-auto px-8 py-4 rounded-full font-bold border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors">
                View Services
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap />, title: "Ultra Fast", desc: "Optimized for 100/100 Lighthouse scores and instant loading." },
              { icon: <Shield />, title: "Secure", desc: "Enterprise-grade security and data protection for your business." },
              { icon: <BarChart3 />, title: "Data Driven", desc: "Every decision backed by advanced analytics and tracking." }
            ].map((feat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800"
              >
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{feat.title}</h3>
                <p className="text-neutral-500">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted by Industry Leaders</h2>
            <div className="flex items-center justify-center gap-1 text-emerald-500">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-800 italic text-lg text-neutral-600 dark:text-neutral-300">
              "The offline tracking solution changed our business. We finally know where our best customers are coming from."
              <div className="mt-6 flex items-center gap-4 not-italic">
                <div className="w-10 h-10 rounded-full bg-neutral-300"></div>
                <div>
                  <div className="font-bold text-sm text-neutral-900 dark:text-white">Sarah Jenkins</div>
                  <div className="text-xs text-neutral-500">CEO, TechFlow</div>
                </div>
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-neutral-100 dark:bg-neutral-800 italic text-lg text-neutral-600 dark:text-neutral-300">
              "Incredible performance and SEO results. Our organic traffic doubled within three months of launching."
              <div className="mt-6 flex items-center gap-4 not-italic">
                <div className="w-10 h-10 rounded-full bg-neutral-300"></div>
                <div>
                  <div className="font-bold text-sm text-neutral-900 dark:text-white">Marcus Chen</div>
                  <div className="text-xs text-neutral-500">Marketing Director, GlobalScale</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-900 rounded-[3rem] border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-12 bg-neutral-900 text-white">
                <h2 className="text-4xl font-bold mb-6">Let's Build Something Great.</h2>
                <p className="text-neutral-400 mb-12">
                  Ready to scale? Fill out the form and our team will get back to you within 24 hours.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                      <Users size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Expert Team</div>
                      <div className="text-sm text-neutral-500">Dedicated specialists for your project.</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                      <BarChart3 size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Result Oriented</div>
                      <div className="text-sm text-neutral-500">We focus on ROI and growth.</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-12">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
