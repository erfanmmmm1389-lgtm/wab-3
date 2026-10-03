import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onAction?: () => void;
  align?: 'right' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  actionText,
  onAction,
  align = 'right',
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8 ${
        align === 'center' ? 'text-center sm:text-center justify-center' : 'text-right'
      } ${className}`}
    >
      <div className={align === 'center' ? 'mx-auto' : ''}>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#202224] text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#68645E] mt-1.5 font-persian max-w-xl text-balance">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#202224] hover:text-[#D4A396] transition-colors py-1 cursor-pointer self-start sm:self-auto shrink-0"
        >
          <span>{actionText}</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
