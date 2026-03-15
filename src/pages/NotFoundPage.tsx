import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export const NotFoundPage: React.FC = () => {
  return (
    <Layout>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-8xl font-black mb-4 text-neutral-200 dark:text-neutral-800">404</h1>
        <h2 className="text-3xl font-bold mb-6">Page Not Found</h2>
        <p className="text-neutral-500 mb-10 max-w-md">
          The page you are looking for doesn't exist or has been moved to a new URL.
        </p>
        <Link 
          to="/" 
          className="bg-emerald-500 text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
        >
          Back to Safety
        </Link>
      </div>
    </Layout>
  );
};
