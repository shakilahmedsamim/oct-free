import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [state, handleSubmit] = useForm("mbdzadzg");
  const navigate = useNavigate();

  if (state.succeeded) {
    navigate('/thank-you');
    return null;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            required
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-transparent focus:border-emerald-500 focus:ring-0 transition-all"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            required
            placeholder="john@example.com"
            className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-transparent focus:border-emerald-500 focus:ring-0 transition-all"
          />
          <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-500 text-xs mt-1" />
        </div>
      </div>
      
      <div>
        <label htmlFor="service" className="block text-sm font-medium mb-2">Service Interested In</label>
        <select
          id="service"
          name="service"
          className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-transparent focus:border-emerald-500 focus:ring-0 transition-all"
        >
          <option>Offline Conversion Tracking</option>
          <option>SEO Strategy</option>
          <option>Custom Development</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your project..."
          className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-transparent focus:border-emerald-500 focus:ring-0 transition-all"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-500 text-xs mt-1" />
      </div>

      <button
        type="submit"
        disabled={state.submitting}
        className="w-full bg-emerald-500 text-white py-4 rounded-xl font-bold hover:bg-emerald-600 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
      >
        {state.submitting ? 'Sending...' : 'Send Message'} <Send size={18} />
      </button>
    </form>
  );
};
