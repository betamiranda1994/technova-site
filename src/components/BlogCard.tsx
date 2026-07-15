import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '../utils/data';

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <article className="group bg-brand-card border border-slate-900 rounded-xl overflow-hidden hover:border-slate-800 transition-all duration-350 hover:-translate-y-1 relative flex flex-col h-full">
      <div className="aspect-video relative overflow-hidden bg-slate-950">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6 flex flex-col flex-grow gap-4">
        {/* Category & Read time */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="text-brand-purple font-semibold uppercase tracking-wider">{post.category}</span>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-brand-purple transition-colors line-clamp-2">
          <Link to={`/blog/${post.id}`}>{post.title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        {/* Metadata */}
        <div className="mt-auto pt-4 border-t border-slate-900 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {post.author}
            </span>
          </div>
          
          <Link
            to={`/blog/${post.id}`}
            className="text-brand-blue group-hover:text-brand-cyan font-semibold flex items-center gap-1.5 transition-colors hover:underline"
          >
            Ler mais
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
