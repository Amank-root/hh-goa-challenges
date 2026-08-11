import { AnimatePresence, motion } from 'framer-motion';

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          className="fixed bottom-6 left-1/2 z-50 whitespace-nowrap rounded-full border-[2.5px] border-ink bg-cream px-5 py-3 font-mono text-[12.5px] font-bold text-ink shadow-[0_10px_30px_rgba(0,0,0,.5)]">
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}