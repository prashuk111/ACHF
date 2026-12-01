import type { ReactNode } from 'react';
import { BagDrawer } from '../common/BagDrawer';
import { SearchModal } from '../common/SearchModal';
import { WishlistDrawer } from '../common/WishlistDrawer';
import { QuickViewModal } from '../products/QuickViewModal';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#292722]">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Global Interactive Overlays */}
      <SearchModal />
      <WishlistDrawer />
      <BagDrawer />
      <QuickViewModal />
    </div>
  );
}

