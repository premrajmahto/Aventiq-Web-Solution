import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo';

export default function PageLoader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B16]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(69,99,255,0.16),transparent_60%)]" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center gap-6"
          >
            <BrandLogo className="scale-110" />
            <div className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-1/2 bg-gradient-to-r from-[#22D3EE] via-[#4563FF] to-[#A855F7]"
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#A1A1AA]">
              Crafting Digital Excellence
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
