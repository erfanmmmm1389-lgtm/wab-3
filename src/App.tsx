/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';

import { Header } from './components/Header/Header';
import { MobileBottomNav } from './components/Header/MobileBottomNav';
import { CartDrawer } from './components/Cart/CartDrawer';
import { Footer } from './components/Footer/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { SkinTypesPage } from './pages/SkinTypesPage';
import { RoutinesPage } from './pages/RoutinesPage';
import { IngredientsPage } from './pages/IngredientsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';

const AppContent: React.FC = () => {
  const { currentRoute } = useNavigation();

  const renderCurrentPage = () => {
    switch (currentRoute.name) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product-details':
        return <ProductDetailsPage productId={currentRoute.productId} />;
      case 'categories':
        return <CategoriesPage />;
      case 'skin-types':
        return <SkinTypesPage />;
      case 'routines':
        return <RoutinesPage />;
      case 'ingredients':
        return <IngredientsPage />;
      case 'favorites':
        return <FavoritesPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'faq':
        return <FAQPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#202224] font-persian selection:bg-[#D4A396]/20">
      <Header />
      <main className="flex-1 pb-16 lg:pb-0">
        {renderCurrentPage()}
      </main>
      <Footer />
      <CartDrawer />
      <MobileBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <NavigationProvider>
      <FavoritesProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </FavoritesProvider>
    </NavigationProvider>
  );
}
