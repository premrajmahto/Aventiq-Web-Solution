import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 14 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101729]/90 text-white shadow-lg backdrop-blur-md transition hover:border-[#22D3EE]/60 hover:bg-[#4563FF] hover:text-white cursor-pointer"
          >
            <ArrowUp className="h-4.5 w-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href="https://wa.me/+918239988743"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-500/95 text-sm font-semibold text-white shadow-[0_10px_30px_-5px_rgba(16,185,129,0.55)] transition hover:-translate-y-0.5 hover:bg-emerald-400 lg:h-auto lg:w-auto lg:px-4 lg:py-3"
      >
        <span className="relative hidden h-2.5 w-2.5 lg:flex">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
        </span>
        <MessageCircle className="h-5 w-5" />
        <span className="hidden lg:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
