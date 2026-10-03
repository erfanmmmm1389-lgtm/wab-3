import React from 'react';
import { Heart } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';

interface FavoriteButtonProps {
  productId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  productId,
  size = 'md',
  className = '',
}) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(productId);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-4.5 h-4.5',
    lg: 'w-5 h-5',
  };

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        toggleFavorite(productId);
      }}
      className={`rounded-full flex items-center justify-center transition-all cursor-pointer backdrop-blur-xs ${sizeClasses[size]} ${
        favorited
          ? 'bg-[#FAF8F5] text-[#B87063] shadow-xs'
          : 'bg-[#FAF8F5]/80 text-[#68645E] hover:text-[#202224] hover:bg-[#FAF8F5]'
      } ${className}`}
      aria-label={favorited ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
    >
      <Heart
        className={`${iconSizes[size]} transition-transform active:scale-125 ${
          favorited ? 'fill-[#B87063] stroke-[#B87063]' : 'stroke-current'
        }`}
      />
    </button>
  );
};
