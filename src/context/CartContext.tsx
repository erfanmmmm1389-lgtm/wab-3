import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, Product, ProductVolume } from '../types';
import { getStorageItem, setStorageItem } from '../utils/storage';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, volume?: ProductVolume, quantity?: number) => void;
  removeFromCart: (productId: string, volumeSize: string) => void;
  updateQuantity: (productId: string, volumeSize: string, newQty: number) => void;
  updateVolume: (productId: string, oldVolumeSize: string, newVolume: ProductVolume) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  discountAmount: number;
  promoCode: string | null;
  promoDiscount: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  shippingFee: number;
  freeShippingThreshold: number;
  finalTotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
}

const STORAGE_KEY = 'lumi_cart_v1';
const FREE_SHIPPING_THRESHOLD = 1000000; // 1,000,000 Toman
const STANDARD_SHIPPING_FEE = 45000; // 45,000 Toman

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    return getStorageItem<CartItem[]>(STORAGE_KEY, []);
  });
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState<number>(0);

  useEffect(() => {
    setStorageItem(STORAGE_KEY, items);
  }, [items]);

  const addToCart = (product: Product, volume?: ProductVolume, quantity = 1) => {
    const selectedVol = volume || product.availableVolumes[0] || {
      size: product.volume,
      persianSize: product.volume,
      priceModifier: 1,
    };

    const calculatedPrice = Math.round(product.price * selectedVol.priceModifier);

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVolume.size === selectedVol.size
      );

      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += quantity;
        return copy;
      } else {
        return [
          ...prev,
          {
            product,
            selectedVolume: selectedVol,
            quantity,
            calculatedPrice,
          },
        ];
      }
    });

    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (productId: string, volumeSize: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedVolume.size === volumeSize)
      )
    );
  };

  const updateQuantity = (productId: string, volumeSize: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(productId, volumeSize);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.selectedVolume.size === volumeSize) {
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const updateVolume = (productId: string, oldVolumeSize: string, newVolume: ProductVolume) => {
    setItems((prev) => {
      const targetItem = prev.find(
        (item) => item.product.id === productId && item.selectedVolume.size === oldVolumeSize
      );
      if (!targetItem) return prev;

      const newCalculatedPrice = Math.round(targetItem.product.price * newVolume.priceModifier);

      // check if item with new volume already exists
      const existingWithNewVol = prev.find(
        (item) => item.product.id === productId && item.selectedVolume.size === newVolume.size
      );

      if (existingWithNewVol) {
        return prev
          .filter((item) => !(item.product.id === productId && item.selectedVolume.size === oldVolumeSize))
          .map((item) => {
            if (item.product.id === productId && item.selectedVolume.size === newVolume.size) {
              return { ...item, quantity: item.quantity + targetItem.quantity };
            }
            return item;
          });
      }

      return prev.map((item) => {
        if (item.product.id === productId && item.selectedVolume.size === oldVolumeSize) {
          return {
            ...item,
            selectedVolume: newVolume,
            calculatedPrice: newCalculatedPrice,
          };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode(null);
    setPromoDiscount(0);
  };

  const applyPromoCode = (code: string) => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'LUMI10') {
      const discount = Math.round(subtotal * 0.1);
      setPromoCode('LUMI10');
      setPromoDiscount(discount);
      return { success: true, message: 'کد تخفیف ۱۰٪ لومی با موفقیت اعمال شد.' };
    }
    if (trimmed === 'WELCOME' || trimmed === 'LUMI50') {
      const discount = 50000;
      setPromoCode(trimmed);
      setPromoDiscount(discount);
      return { success: true, message: 'کد تخفیف ۵۰,۰۰۰ تومانی خوش‌آمدگویی اعمال شد.' };
    }
    return { success: false, message: 'کد تخفیف وارد شده معتبر نمی‌باشد.' };
  };

  const removePromoCode = () => {
    setPromoCode(null);
    setPromoDiscount(0);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.calculatedPrice * item.quantity,
    0
  );

  // Recalculate promo discount if subtotal changed
  const effectivePromoDiscount = promoCode === 'LUMI10' ? Math.round(subtotal * 0.1) : promoDiscount;

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;

  const finalTotal = Math.max(0, subtotal - effectivePromoDiscount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        updateVolume,
        clearCart,
        itemCount,
        subtotal,
        discountAmount: effectivePromoDiscount,
        promoCode,
        promoDiscount: effectivePromoDiscount,
        applyPromoCode,
        removePromoCode,
        shippingFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        finalTotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
