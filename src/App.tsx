import React, { useState, useEffect, useCallback } from 'react';
import { PageId, Language, Product, CartItem } from './types';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomeView } from './components/pages/HomeView';
import { AboutView } from './components/pages/AboutView';
import { ContinuingEducationView } from './components/pages/ContinuingEducationView';
import { CreativityInnovationView } from './components/pages/CreativityInnovationView';
import { CommunityWellnessView } from './components/pages/CommunityWellnessView';
import { ContentKnowledgeView } from './components/pages/ContentKnowledgeView';
import { ResearchView } from './components/pages/ResearchView';
import { EventsView } from './components/pages/EventsView';
import { MembershipView } from './components/pages/MembershipView';
import { ShopView } from './components/pages/ShopView';
import { AppointmentModal } from './components/common/AppointmentModal';
import { CartDrawer } from './components/common/CartDrawer';
import { WhatsAppButton } from './components/common/WhatsAppButton';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'continuing-education',
  'creativity-innovation',
  'community-wellness',
  'content-knowledge',
  'research',
  'events',
  'membership',
  'shop'
];

export default function App() {
  const getPageFromLocation = (): PageId => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase().trim();
    if (VALID_PAGES.includes(hash as PageId)) {
      return hash as PageId;
    }
    return 'home';
  };

  const [currentPage, setCurrentPageState] = useState<PageId>(getPageFromLocation);
  const [language, setLanguage] = useState<Language>('en');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);

  // Sync state with browser location
  useEffect(() => {
    const syncPage = () => {
      const page = getPageFromLocation();
      setCurrentPageState(page);
    };

    // Immediate check on mount
    syncPage();

    window.addEventListener('hashchange', syncPage);
    window.addEventListener('popstate', syncPage);

    return () => {
      window.removeEventListener('hashchange', syncPage);
      window.removeEventListener('popstate', syncPage);
    };
  }, []);

  // Custom navigate function that sets state and URL hash
  const navigateTo = useCallback((page: PageId) => {
    setCurrentPageState(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync document title and meta with current page
  useEffect(() => {
    const titles: Record<PageId, { en: string; ar: string }> = {
      home: {
        en: 'Oasis Psychology Creations | Where Psychology Meets Innovation',
        ar: 'واحة الإبداع النفسي | حيث يلتقي علم النفس بالابتكار والتطوير'
      },
      about: {
        en: 'About Dr. Yosra Morsy | Oasis Psychology Creations',
        ar: 'عن د. يسرى مرسي والواحة | Oasis Psychology Creations'
      },
      'continuing-education': {
        en: 'Continuing Education & Training | Oasis Psychology Creations',
        ar: 'التعليم المستمر والتدريب الإكلينيكي | Oasis Psychology Creations'
      },
      'creativity-innovation': {
        en: 'Creativity & Innovation Unit | Oasis Psychology Creations',
        ar: 'وحدة الإبداع والابتكار والغرفة الحسية | Oasis Psychology Creations'
      },
      'community-wellness': {
        en: 'Community Wellness Services | Oasis Psychology Creations',
        ar: 'خدمات عافية المجتمع ونوادي الدعم | Oasis Psychology Creations'
      },
      'content-knowledge': {
        en: 'Content & Knowledge Unit | Oasis Psychology Creations',
        ar: 'وحدة المحتوى والمعرفة وبودكاست نبض الوعي | Oasis Psychology Creations'
      },
      research: {
        en: 'Psychological Research & Projects | Oasis Psychology Creations',
        ar: 'الأبحاث النفسية والمشاريع العلمية | Oasis Psychology Creations'
      },
      events: {
        en: 'Events & Workshops | Oasis Psychology Creations',
        ar: 'الفعاليات وورش العمل | Oasis Psychology Creations'
      },
      membership: {
        en: 'Membership & Subscriptions | Oasis Psychology Creations',
        ar: 'العضوية والاشتراكات الشهرية والسنوية | Oasis Psychology Creations'
      },
      shop: {
        en: 'Official Bookstore & Therapeutic Resources | Oasis Psychology Creations',
        ar: 'المتجر والمكتبة الإكلينيكية الرسمية | Oasis Psychology Creations'
      }
    };

    const currentMeta = titles[currentPage] || titles.home;
    document.title = language === 'ar' ? currentMeta.ar : currentMeta.en;
  }, [currentPage, language]);

  // Cart operations
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
        darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
      }`}
    >
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={navigateTo}
        cartCount={cartTotalCount}
        openCart={() => setIsCartOpen(true)}
        openAppointmentModal={() => setIsAppointmentModalOpen(true)}
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomeView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'about' && (
          <AboutView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'continuing-education' && (
          <ContinuingEducationView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'creativity-innovation' && (
          <CreativityInnovationView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'community-wellness' && (
          <CommunityWellnessView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'content-knowledge' && (
          <ContentKnowledgeView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'research' && (
          <ResearchView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'events' && (
          <EventsView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'membership' && (
          <MembershipView
            navigateTo={navigateTo}
            openAppointmentModal={() => setIsAppointmentModalOpen(true)}
            language={language}
          />
        )}
        {currentPage === 'shop' && (
          <ShopView
            navigateTo={navigateTo}
            addToCart={addToCart}
            openCart={() => setIsCartOpen(true)}
            language={language}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentPage={navigateTo}
        openAppointmentModal={() => setIsAppointmentModalOpen(true)}
        language={language}
      />

      {/* Floating WhatsApp Action */}
      <WhatsAppButton language={language} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        clearCart={clearCart}
        language={language}
      />

      {/* Appointment / Consultation Booking Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        language={language}
      />
    </div>
  );
}
