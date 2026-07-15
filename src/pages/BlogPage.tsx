import React, { useEffect } from 'react';
import { BLOG_POSTS } from '../utils/data';
import { BlogCard } from '../components/BlogCard';

export const BlogPage: React.FC = () => {
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-brand-dark pt-28 pb-20 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 rounded-full">
            Nossos Artigos
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Blog & <span className="text-gradient font-extrabold">Insights</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl">
            Acompanhe as últimas tendências de mercado, tutoriais de tecnologia, e novidades sobre inteligência artificial e desenvolvimento.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
};
