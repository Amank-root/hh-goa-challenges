import { motion } from 'framer-motion';

export default function Header() {
  return (
    <motion.header
      className="flex flex-col gap-7 px-0.5 pb-7 pt-4 md:flex-row md:items-end md:justify-between"
      initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, ease: 'easeOut' }}>
      <div>
        <h1 className="m-0 font-display text-[clamp(46px,7.2vw,92px)] uppercase leading-[.92] tracking-[1px] text-cream">
          Frame <span className="hollow">Your</span><br />
          <span className="font-deva normal-case text-punch">गोवा</span> 2026
        </h1>
        <p className="mt-3.5 max-w-[560px] font-mono text-xs leading-relaxed tracking-[.08em] text-dim">
          the <b className="text-sun">hacker house goa</b> print studio — feed it a photo, press out a postcard,
          a lineup poster or a VIP laminate. everything runs in your browser. <b className="text-sun">no login, no waiting.</b>
        </p>
      </div>
      <div className="relative h-[170px] min-w-[220px] shrink-0 max-md:hidden" aria-hidden="true">
        <motion.div
          className="absolute right-[26px] top-0 border-[3px] border-ink bg-cream px-3 py-2 text-xl text-ink shadow-[6px_7px_0_rgba(0,0,0,.45)]"
          animate={{ rotate: [8, 12, 8] }} transition={{ repeat: Infinity, duration: 5 }}>🌴</motion.div>
        <div className="absolute left-2 top-1.5 rotate-3 border-[3px] border-ink bg-sun px-4 py-2.5 font-mono text-[13px] font-bold leading-snug tracking-[.06em] text-ink shadow-[6px_7px_0_rgba(0,0,0,.45)]">
          OCT 28–31<br /><b>GOA, INDIA</b>
        </div>
        <div className="absolute right-0 top-[86px] -rotate-6 border-[3px] border-ink bg-punch px-4 py-2.5 font-mono text-[13px] font-bold tracking-[.06em] text-white shadow-[6px_7px_0_rgba(0,0,0,.45)]">
          #FrameInGoa
        </div>
      </div>
    </motion.header>
  );
}