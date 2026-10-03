import React from 'react';
import { Trash2 } from 'lucide-react';
import { CartItem } from '../../types';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import { QuantitySelector } from '../Product/QuantitySelector';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, updateVolume, removeFromCart } = useCart();
  const { product, selectedVolume, quantity, calculatedPrice } = item;

  return (
    <div className="flex gap-3 py-3 border-b border-[#E8E2DA] last:border-b-0">
      {/* Thumbnail */}
      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#F5EFEB] rounded-lg overflow-hidden shrink-0 border border-[#E8E2DA]">
        <img
          src={product.images[0]}
          alt={product.persianName}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h4 className="text-xs sm:text-sm font-semibold text-[#202224] line-clamp-1">
              {product.persianName}
            </h4>
            <button
              onClick={() => removeFromCart(product.id, selectedVolume.size)}
              className="text-[#8F8B85] hover:text-[#B87063] transition-colors p-1"
              aria-label="حذف کالا"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Volume Selector in Cart */}
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[11px] text-[#8F8B85]">حجم:</span>
            {product.availableVolumes.length > 1 ? (
              <select
                value={selectedVolume.size}
                onChange={(e) => {
                  const targetVol = product.availableVolumes.find(
                    (v) => v.size === e.target.value
                  );
                  if (targetVol) {
                    updateVolume(product.id, selectedVolume.size, targetVol);
                  }
                }}
                className="text-xs bg-[#F5EFEB] text-[#202224] border border-[#E8E2DA] rounded px-1.5 py-0.5 font-persian focus:outline-none"
              >
                {product.availableVolumes.map((vol) => (
                  <option key={vol.size} value={vol.size}>
                    {vol.persianSize}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-xs text-[#68645E] font-medium font-persian">
                {selectedVolume.persianSize}
              </span>
            )}
          </div>
        </div>

        {/* Quantity and Price */}
        <div className="flex items-center justify-between mt-2">
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => updateQuantity(product.id, selectedVolume.size, quantity + 1)}
            onDecrement={() => updateQuantity(product.id, selectedVolume.size, quantity - 1)}
            size="sm"
          />

          <span className="text-xs sm:text-sm font-bold text-[#202224] font-persian">
            {formatPrice(calculatedPrice * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
};
