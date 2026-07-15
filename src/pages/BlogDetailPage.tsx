import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, Clock, ArrowLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../utils/data';

export const BlogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.id === id);

  // Scroll to top on load or ID change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-brand-dark pt-32 pb-20 flex items-center justify-center">
        <div className="text-center flex flex-col gap-4 items-center">
          <h2 className="text-2xl font-bold text-white">Artigo não encontrado</h2>
          <p className="text-slate-400">O post que você está tentando acessar não existe.</p>
          <Link to="/blog" className="text-brand-purple hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Voltar para o blog
          </Link>
        </div>
      </div>
    );
  }

  // Get related posts (exclude current)
  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <main className="min-h-screen bg-brand-dark pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">Início</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/blog" className="hover:text-white transition-colors">Blog</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-slate-300 truncate max-w-[200px]">{post.title}</span>
        </nav>

        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-white mb-6 gap-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para todos os posts
        </Link>

        {/* Article Header */}
        <header className="flex flex-col gap-4 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 rounded-full px-3 py-1 w-fit">
            {post.category}
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight font-sans">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-slate-500 pt-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              Por {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 mb-10 border border-slate-900">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <article className="prose prose-invert prose-indigo max-w-none text-slate-350 leading-relaxed space-y-6 text-base sm:text-lg">
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('###')) {
              return (
                <h3 key={index} className="text-2xl font-bold text-white pt-4 font-sans">
                  {paragraph.replace('###', '').trim()}
                </h3>
              );
            }
            if (paragraph.startsWith('- ') || paragraph.startsWith('1. ')) {
              return (
                <ul key={index} className="list-disc list-inside space-y-2 pl-4 text-slate-350">
                  {paragraph.split('\n').map((item, itemIdx) => (
                    <li key={itemIdx}>{item.replace(/^[-*]|\d+\./, '').trim()}</li>
                  ))}
                </ul>
              );
            }
            return <p key={index}>{paragraph}</p>;
          })}
        </article>

        {/* Share Section placeholder */}
        <div className="border-t border-b border-slate-900 py-6 my-12 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Gostou deste artigo?</span>
          <div className="flex gap-3">
            <span className="text-xs text-slate-500">Compartilhe e ajude outras pessoas a inovar!</span>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div>
            <h3 className="text-xl font-bold text-white mb-6 font-sans">Artigos Recomendados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((related) => (
                <div key={related.id} className="bg-brand-card border border-slate-900 rounded-xl overflow-hidden p-5 flex flex-col gap-3">
                  <span className="text-[11px] font-semibold text-brand-purple uppercase">{related.category}</span>
                  <h4 className="text-base font-bold text-white line-clamp-2 hover:text-brand-purple">
                    <Link to={`/blog/${related.id}`}>{related.title}</Link>
                  </h4>
                  <Link to={`/blog/${related.id}`} className="text-xs text-brand-blue font-semibold hover:underline mt-auto">
                    Ler artigo →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
