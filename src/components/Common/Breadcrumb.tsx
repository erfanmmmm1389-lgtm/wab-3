import React from 'react';
import { ChevronLeft, Home } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const { navigate } = useNavigation();

  return (
    <nav aria-label="مسیر صفحه" className="flex items-center gap-1.5 text-xs text-[#8F8B85] py-2 overflow-x-auto whitespace-nowrap">
      <button
        onClick={() => navigate({ name: 'home' })}
        className="flex items-center gap-1 hover:text-[#202224] transition-colors cursor-pointer"
        aria-label="صفحه اصلی"
      >
        <Home className="w-3.5 h-3.5" />
        <span>خانه</span>
      </button>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={idx}>
            <ChevronLeft className="w-3 h-3 text-[#8F8B85]/60 shrink-0" />
            {isLast || !item.onClick ? (
              <span className="text-[#202224] font-medium truncate max-w-[200px] sm:max-w-none">
                {item.label}
              </span>
            ) : (
              <button
                onClick={item.onClick}
                className="hover:text-[#202224] transition-colors cursor-pointer truncate max-w-[150px] sm:max-w-none"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
