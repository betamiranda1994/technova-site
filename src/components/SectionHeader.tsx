import React from 'react';

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center'
}) => {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <div className={`flex flex-col gap-3 mb-16 max-w-3xl ${alignClass} ${align === 'center' ? 'mx-auto' : ''}`}>
      <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 rounded-full w-fit">
        {badge}
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
        {title}
      </h2>
      <p className="text-slate-400 text-lg leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
};
