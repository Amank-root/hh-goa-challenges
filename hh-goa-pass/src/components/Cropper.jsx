export default function Cropper({ shape, zoom, onZoom, imgElRef, src, onImgLoad, onDown, onMove, onUp }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-6">
      <div
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        className={
          'relative h-[210px] w-[210px] shrink-0 touch-none overflow-hidden border-[3px] border-sun bg-ink shadow-[6px_6px_0_rgba(0,0,0,.45)] ' +
          (shape === 'round' ? 'rounded-full' : 'rounded-[18px]')
        }>
        <img ref={imgElRef} src={src} alt="" draggable={false} className="crop-img" onLoad={onImgLoad} />
        <div className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-mono text-[9.5px] uppercase tracking-[.08em] text-cream/70">
          drag to reposition
        </div>
      </div>
      <div className="min-w-[170px] flex-1">
        <label className="mb-2 block font-mono text-[11px] uppercase tracking-[.1em] text-dim">Zoom</label>
        <input type="range" min="1" max="4" step="0.01" value={zoom} className="w-full accent-punch"
          onChange={(e) => onZoom(parseFloat(e.target.value))} />
        <p className="mt-2.5 text-xs leading-relaxed text-dim">
          Portrait, landscape, off-centre — all good. Drag inside the frame, pinch the zoom, watch the proof update live.
        </p>
      </div>
    </div>
  );
}