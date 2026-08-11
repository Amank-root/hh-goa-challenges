import { motion, AnimatePresence } from 'framer-motion';
import { FORMATS } from '../data/formats.js';

export default function FormatStubs({ format, onChange }) {
    return (
        <>
            <motion.div className="mb-3 mt-2 flex flex-wrap gap-[18px]"
                initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1, duration: .5 }}>
                {Object.keys(FORMATS).map(k => (
                    <motion.button
                        key={k}
                        whileTap={{ scale: .95 }} whileHover={{ y: -2 }}
                        onClick={() => onChange(k)}
                        className={
                            'stub-notch relative cursor-pointer border-[2.5px] border-ink px-6 py-3 font-mono text-[12.5px] font-bold uppercase tracking-[.05em] ' +
                            (format === k
                                ? '-translate-y-[3px] -rotate-1 bg-sun text-ink shadow-[7px_8px_0_rgba(0,0,0,.5)]'
                                : 'bg-cream text-ink shadow-[0_5px_0_rgba(0,0,0,.4)]')
                        }>
                        {FORMATS[k].label}
                        <small className="mt-[3px] block text-[10px] font-medium tracking-[.08em] opacity-65">{FORMATS[k].sub}</small>
                    </motion.button>
                ))}
            </motion.div>
            <AnimatePresence mode="wait">
                <motion.p key={format} className="mb-7 min-h-[42px] max-w-[760px] text-[12.5px] leading-relaxed text-dim"
                    initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>
                    {FORMATS[format].desc}
                </motion.p>
            </AnimatePresence>
        </>
    );
}