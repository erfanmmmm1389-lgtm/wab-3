import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  onAction,
}) => {
  return (
    <div className="py-16 sm:py-20 px-6 text-center max-w-md mx-auto flex flex-col items-center">
      <div className="w-16 h-16 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#8F8B85] mb-4">
        <Icon className="w-8 h-8 stroke-[1.5]" />
      </div>

      <h3 className="text-base sm:text-lg font-bold text-[#202224]">{title}</h3>
      <p className="text-xs sm:text-sm text-[#68645E] mt-2 font-persian leading-relaxed">
        {description}
      </p>

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-6 bg-[#202224] hover:bg-[#34373A] text-[#FAF8F5] text-xs font-semibold px-6 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
