import { motion } from 'framer-motion';
import { btnBase } from '../lib/ui.js';

export default function ProofMat(props) {
  const {
    hasImg, cfg, format, isFlipped, onFlip, caption, onCaption, proofMeta,
    onDownload, onShare, canvasRef, canvasBackRef,
  } = props;

  return (
    <motion.div className="mat-grid relative rounded-[22px] border-[1.5px] border-cream/15 px-7 pb-6 pt-9"
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .26, duration: .55 }}>
      <span className="absolute -top-[13px] left-6 border-[2.5px] border-ink bg-sun px-3.5 py-[5px] font-mono text-[11px] font-bold uppercase tracking-[.16em] text-ink shadow-[4px_4px_0_rgba(0,0,0,.45)]">
        Press proof
      </span>

      <div className="relative z-10 flex flex-col items-center">
        {!hasImg && (
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center text-[13px] text-dim/60">
            <motion.div className="mb-3.5 text-5xl" animate={{ y: [0, -8, 0], rotate: [-3, 4, -3] }} transition={{ repeat: Infinity, duration: 4 }}>🖨️</motion.div>
            The press is idle. Load a photo on the left and pick a format — your proof lands here instantly.
          </div>
        )}

        {hasImg && (
          <>
            <motion.div key={format} className="relative w-full [perspective:1800px]" style={{ maxWidth: cfg.maxW }}
              initial={{ scale: .93, rotate: -1.2, opacity: .5 }} animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
              <span className="tape tape-tl"></span><span className="tape tape-tr"></span>
              <motion.div className="relative w-full" style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: isFlipped ? 180 : 0 }} transition={{ duration: .7, ease: [.4, .15, .2, 1] }}>
                <div className="flip-face relative w-full overflow-hidden rounded-[10px] bg-ink leading-none shadow-[0_26px_70px_rgba(0,0,0,.55),0_0_0_1.5px_rgba(243,236,216,.15)]">
                  {cfg.hasBack && <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-full bg-ink/75 px-2.5 py-[5px] font-mono text-[9.5px] uppercase tracking-[.12em] text-dim">front</span>}
                  <canvas ref={canvasRef} className="block h-auto w-full"></canvas>
                </div>
                {cfg.hasBack && (
                  <div className="flip-face absolute inset-x-0 top-0 overflow-hidden rounded-[10px] bg-ink leading-none shadow-[0_26px_70px_rgba(0,0,0,.55),0_0_0_1.5px_rgba(243,236,216,.15)]"
                    style={{ transform: 'rotateY(180deg)' }}>
                    <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-full bg-ink/75 px-2.5 py-[5px] font-mono text-[9.5px] uppercase tracking-[.12em] text-dim">back</span>
                    <canvas ref={canvasBackRef} className="block h-auto w-full"></canvas>
                  </div>
                )}
              </motion.div>
            </motion.div>

            <div className="mt-3.5 font-mono text-[10.5px] uppercase tracking-[.1em] text-dim/60">{proofMeta || 'warming up the press…'}</div>

            <div className="mt-4 flex w-full flex-wrap gap-3" style={{ maxWidth: cfg.maxW }}>
              <motion.button whileTap={{ y: 3, scale: .98 }} whileHover={{ y: -1 }} onClick={onDownload}
                className={btnBase + ' bg-sun text-ink'}>↓ Download</motion.button>
              {cfg.hasBack && (
                <motion.button whileTap={{ y: 3, scale: .98 }} whileHover={{ y: -1 }} onClick={onFlip}
                  className={btnBase + ' border-dashed border-cream/50 bg-cream/10 text-cream shadow-[0_5px_0_rgba(0,0,0,.35)]'}>⟲ Flip</motion.button>
              )}
              <motion.button whileTap={{ y: 3, scale: .98 }} whileHover={{ y: -1 }} onClick={onShare}
                className={btnBase + ' bg-punch text-white'}>𝕏 Share on X</motion.button>
            </div>

            <div className="mt-4 w-full" style={{ maxWidth: cfg.maxW }}>
              <label className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[.1em] text-dim">Caption (editable)</label>
              <textarea value={caption} onChange={onCaption}
                className="min-h-[64px] w-full resize-y rounded-[10px] border-2 border-cream/20 bg-ink/55 px-3 py-2.5 font-sans text-[13px] text-dim outline-none focus:border-sun focus:text-cream" />
            </div>
            <p className="mt-3 text-center text-[11.5px] leading-relaxed text-dim/60" style={{ maxWidth: cfg.maxW }}>
              𝕏 Share downloads your PNG and opens X with this caption already typed in the compose box —
              just attach the downloaded file and post. Download grabs whichever side is showing.
            </p>
          </>
        )}
      </div>
    </motion.div>
  );
}