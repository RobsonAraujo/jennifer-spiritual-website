import { header } from '@/content/en';
import { About } from '@/features/about';
import { Booking } from '@/features/booking';
import { Contact } from '@/features/contact';
import { Direction } from '@/features/direction';
import { Faq } from '@/features/faq';
import { Hero } from '@/features/hero';
import { Interlude } from '@/features/interlude';
import { Offerings } from '@/features/offerings';
import { QuickAccess } from '@/features/quick-access';
import { SessionFlow } from '@/features/session-flow';
import { FloatingWhatsApp } from './layout/FloatingWhatsApp';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';

export function App() {
  return (
    <>
      <a
        href="#main"
        className="bg-blue text-bg sr-only z-50 rounded-full px-5 py-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {header.skipLink}
      </a>
      <Header />
      <main id="main">
        <Hero>
          <QuickAccess />
        </Hero>
        <Direction />
        <Offerings />
        <Interlude />
        <SessionFlow />
        <About />
        <Booking />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
