import { motion } from 'framer-motion';
import { inputCls, labelCls, optCls, linkCls } from '../lib/ui.js';

export default function BuilderForm({ fields, onField, onShuffle, onReroll }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
      style={{ overflow: 'hidden' }}>
      <div className="mb-4 mt-7 flex items-center gap-3">
        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center border-[2.5px] border-ink bg-punch font-mono text-[13px] font-bold text-white shadow-[3px_3px_0_rgba(0,0,0,.4)]">2</span>
        <h2 className="m-0 font-mono text-xs uppercase tracking-[.18em] text-sun">Set the type</h2>
      </div>

      <div className="mb-3.5">
        <label className={labelCls}>Headliner name</label>
        <input type="text" className={inputCls} value={fields.name} maxLength={34} placeholder="e.g. Madhavan Singh" onChange={onField('name')} />
      </div>

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
        <div className="mb-3.5">
          <label className={labelCls}>Role / stack</label>
          <input type="text" className={inputCls} value={fields.role} maxLength={30} placeholder="e.g. Full Stack Dev" onChange={onField('role')} />
        </div>
        <div className="mb-3.5">
          <label className={labelCls}>Location <span className={optCls}>(opt)</span></label>
          <input type="text" className={inputCls} value={fields.location} maxLength={24} placeholder="e.g. Goa, India" onChange={onField('location')} />
        </div>
      </div>

      <div className="mb-3.5">
        <label className={labelCls}>Builder title <span className={optCls}>(auto — shuffle it)</span></label>
        <div className="flex gap-2">
          <input type="text" className={inputCls} value={fields.title} maxLength={28} placeholder="Binary Beachcomber" onChange={onField('title')} />
          <motion.button whileTap={{ rotate: 160, scale: .9 }} type="button" title="Shuffle title" onClick={onShuffle}
            className="w-[46px] shrink-0 cursor-pointer rounded-[10px] border-2 border-ink bg-punch text-[17px] text-white shadow-[0_4px_0_rgba(0,0,0,.4)]">⟳</motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
        <div className="mb-3.5">
          <label className={labelCls}>X handle <span className={optCls}>(opt)</span></label>
          <input type="text" className={inputCls} value={fields.handle} maxLength={20} placeholder="yourhandle" onChange={onField('handle')} />
        </div>
        <div className="mb-3.5">
          <label className={labelCls}>GitHub <span className={optCls}>(opt)</span></label>
          <input type="text" className={inputCls} value={fields.github} maxLength={24} placeholder="yourhandle" onChange={onField('github')} />
        </div>
      </div>

      <div className="mb-3.5">
        <label className={labelCls}>LinkedIn <span className={optCls}>(opt)</span></label>
        <input type="text" className={inputCls} value={fields.linkedin} maxLength={28} placeholder="in/your-name" onChange={onField('linkedin')} />
      </div>

      <button type="button" className={linkCls} onClick={onReroll}>🎲 reroll pass id</button>
    </motion.div>
  );
}