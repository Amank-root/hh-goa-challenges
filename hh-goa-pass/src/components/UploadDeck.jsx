import { motion, AnimatePresence } from 'framer-motion';
import Cropper from './Cropper.jsx';
import BuilderForm from './BuilderForm.jsx';
import { linkCls } from '../lib/ui.js';

export default function UploadDeck(props) {
  const {
    hasImg, showForm, dragOver, onDragOver, onDragLeave, onDrop, onPick, onFile, fileRef,
    onSamplePhoto, onSampleArt, cropper, form,
  } = props;

  return (
    <motion.div className="rounded-[22px] border-[1.5px] border-cream/15 bg-cream/5 p-6"
      initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .55 }}>

      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center border-[2.5px] border-ink bg-punch font-mono text-[13px] font-bold text-white shadow-[3px_3px_0_rgba(0,0,0,.4)]">1</span>
        <h2 className="m-0 font-mono text-xs uppercase tracking-[.18em] text-sun">Load the press</h2>
      </div>

      <div
        onClick={onPick}
        onDragOver={onDragOver} onDragLeave={onDragLeave} onDrop={onDrop}
        className={
          'cursor-pointer rounded-2xl border-[3px] border-dashed border-cream/35 bg-ink/35 p-6 text-center text-xs text-dim transition-colors ' +
          (dragOver ? 'border-punch bg-punch/10' : 'hover:border-punch hover:bg-punch/10')
        }>
        <span className="mb-2 block text-4xl drop-shadow-[3px_3px_0_rgba(0,0,0,.4)]">🎞️</span>
        <strong className="mb-1 block text-[15px] text-cream">{hasImg ? 'Loaded — tap to replace' : 'Tap to upload · or drop a photo'}</strong>
        JPG · PNG · iPhone HEIC — stays on your device
        <input ref={fileRef} type="file" accept="image/*,.heic,.heif" className="hidden"
          onChange={(e) => { onFile(e.target.files && e.target.files[0]); e.target.value = ''; }} />
      </div>

      <div className="mt-2.5 text-center">
        no photo handy?{' '}
        <button type="button" className={linkCls} onClick={onSamplePhoto}>use sample photo</button> ·{' '}
        <button type="button" className={linkCls} onClick={onSampleArt}>use sample art</button>
      </div>

      <AnimatePresence>
        {hasImg && (
          <motion.div key="cropper" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden' }}>
            <Cropper {...cropper} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {hasImg && showForm && <BuilderForm key="form" {...form} />}
      </AnimatePresence>
    </motion.div>
  );
}