import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import heic2any from 'heic2any';
import Ticker from './components/Ticker.jsx';
import Header from './components/Header.jsx';
import FormatStubs from './components/FormatStubs.jsx';
import UploadDeck from './components/UploadDeck.jsx';
import ProofMat from './components/ProofMat.jsx';
import Toast from './components/Toast.jsx';
import { FORMATS, SAMPLE_PHOTO, SAMPLE_ART, SVG_FALLBACK } from './data/formats.js';
import { randomTitle, makePassId } from './lib/ids.js';
import { renderPfp, renderPoster, renderVipFront, renderVipBack } from './lib/renderers.js';

const VIEW = 210;

export default function App() {
  const [format, setFormat] = useState('pfp');
  const [fields, setFields] = useState({ name: '', role: '', location: '', title: randomTitle(), handle: '', github: '', linkedin: '' });
  const [nonce, setNonce] = useState(() => Math.random().toString(36).slice(2, 8));
  const [imgVersion, setImgVersion] = useState(0);
  const [hasImg, setHasImg] = useState(false);
  const [cropSrc, setCropSrc] = useState('');
  const [isFlipped, setFlipped] = useState(false);
  const [caption, setCaption] = useState('');
  const [proofMeta, setProofMeta] = useState('');
  const [proofCount, setProofCount] = useState(0);
  const [toast, setToast] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [zoom, setZoom] = useState(1);

  const imgRef = useRef(null);
  const cropRef = useRef({ scale: 1, tx: 0, ty: 0 });
  const canvasRef = useRef(null);
  const canvasBackRef = useRef(null);
  const cropImgRef = useRef(null);
  const fileRef = useRef(null);
  const rafRef = useRef(0);
  const proofRef = useRef(0);
  const dragRef = useRef(null);
  const toastTimer = useRef(null);

  const cfg = FORMATS[format];

  const showToast = useCallback((m) => {
    setToast(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  /* re-render canvases once webfonts are ready */
  useEffect(() => {
    let alive = true;
    if (document.fonts) {
      Promise.all([
        document.fonts.load('40px Anton', 'HH'),
        document.fonts.load('40px "Rozha One"', 'गोवा'),
        document.fonts.load('700 20px "JetBrains Mono"', 'HH'),
        document.fonts.load('500 20px "JetBrains Mono"', 'HH'),
        document.fonts.load('600 20px Poppins', 'HH'),
      ]).then(() => { if (alive) setImgVersion(v => v + 1); }).catch(() => {});
      document.fonts.ready.then(() => { if (alive) setImgVersion(v => v + 1); });
    }
    return () => { alive = false; };
  }, []);

  /* ---------- crop math ---------- */
  const layoutCrop = useCallback(() => {
    const imgEl = cropImgRef.current, img = imgRef.current;
    if (!imgEl || !img) return;
    const st = cropRef.current;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const total = Math.max(VIEW / iw, VIEW / ih) * st.scale;
    const dw = iw * total, dh = ih * total;
    const mx = Math.max(0, (dw - VIEW) / 2), my = Math.max(0, (dh - VIEW) / 2);
    st.tx = Math.max(-mx, Math.min(mx, st.tx));
    st.ty = Math.max(-my, Math.min(my, st.ty));
    imgEl.style.width = dw + 'px'; imgEl.style.height = dh + 'px';
    imgEl.style.transform = 'translate(' + (((VIEW - dw) / 2) + st.tx) + 'px,' + (((VIEW - dh) / 2) + st.ty) + 'px)';
  }, []);

  const getCropRect = useCallback(() => {
    const img = imgRef.current, st = cropRef.current;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    const total = Math.max(VIEW / iw, VIEW / ih) * st.scale;
    const dw = iw * total, dh = ih * total;
    const left = (VIEW - dw) / 2 + st.tx, top = (VIEW - dh) / 2 + st.ty;
    let sx = (0 - left) / total, sy = (0 - top) / total;
    const ss = VIEW / total;
    sx = Math.max(0, Math.min(iw - ss, sx)); sy = Math.max(0, Math.min(ih - ss, sy));
    return { sx, sy, sw: ss, sh: ss };
  }, []);

  const values = useMemo(() => {
    const name = fields.name.trim() || 'Your Name Here';
    return {
      name, upper: name.toUpperCase(),
      role: fields.role.trim() || 'Hacker',
      location: fields.location.trim() || 'Goa, India',
      title: fields.title.trim() || 'Binary Beachcomber',
      handle: fields.handle.trim() ? '@' + fields.handle.trim().replace(/^@/, '') : '@you',
      github: fields.github.trim() ? fields.github.trim().replace(/^@/, '') : 'you',
      linkedin: fields.linkedin.trim() ? fields.linkedin.trim().replace(/^\//, '') : 'in/you',
    };
  }, [fields]);

  /* ---------- render pipeline ---------- */
  const doRender = useCallback(() => {
    const img = imgRef.current, cv = canvasRef.current;
    if (!img || !cv) return;
    const pid = makePassId(nonce);
    const rect = getCropRect();
    const ctx = cv.getContext('2d');
    if (format === 'pfp') { cv.width = 1080; cv.height = 1080; renderPfp(ctx, img, rect, pid); }
    else if (format === 'poster') { cv.width = 1080; cv.height = 1350; renderPoster(ctx, img, rect, values, pid); }
    else {
      cv.width = 1080; cv.height = 1620; renderVipFront(ctx, img, rect, values, pid);
      const cb = canvasBackRef.current;
      if (cb) { cb.width = 1080; cb.height = 1620; renderVipBack(cb.getContext('2d'), values, pid); }
    }
    proofRef.current += 1;
    setProofCount(proofRef.current);
    const meta = 'proof #' + String(proofRef.current).padStart(3, '0') + ' · ' + format + ' · ' + cv.width + '×' + cv.height + 'px · ready to press ✓';
    setProofMeta(prev => (prev === meta ? prev : meta));
  }, [format, nonce, values, getCropRect]);

  const schedule = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(doRender);
  }, [doRender]);

  useEffect(() => { if (hasImg) schedule(); }, [hasImg, imgVersion, schedule]);

  useEffect(() => {
    const n = fields.name.trim();
    if (format === 'pfp') setCaption('Postcard from paradise 🌴 stamped, postmarked and shipped straight to your feed. See you at Hacker House Goa! #FrameInGoa\n\nOct 28–31, 2026 · hhgoa.com');
    else if (format === 'poster') setCaption('Fresh off the press 🎪 ' + (n || 'A builder') + ' live on the Hacker House Goa lineup 🌴 #FrameInGoa\n\nOne night only · Oct 28–31, 2026 · hhgoa.com');
    else setCaption('ALL ACCESS unlocked 🔑 my VIP laminate for Hacker House Goa ⚡ #FrameInGoa\n\nOct 28–31, 2026 · hhgoa.com');
    setFlipped(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [format, hasImg]);

  /* ---------- upload ---------- */
  const loadFromSrc = useCallback((src) => {
    const t = new Image();
    t.onload = () => {
      imgRef.current = t;
      cropRef.current = { scale: 1, tx: 0, ty: 0 };
      setZoom(1);
      setCropSrc(src);            // ← prop-driven src, survives conditional mount
      setHasImg(true);
      setImgVersion(v => v + 1);
      requestAnimationFrame(() => layoutCrop());
    };
    t.onerror = () => showToast("Couldn't decode that image — try JPG/PNG.");
    t.src = src;
  }, [layoutCrop, showToast]);

  const readBlob = useCallback((blob) => {
    const r = new FileReader();
    r.onload = (e) => loadFromSrc(e.target.result);
    r.onerror = () => showToast("Couldn't read that file.");
    r.readAsDataURL(blob);
  }, [loadFromSrc, showToast]);

  const handleFile = useCallback((file) => {
    if (!file) return;
    const isHeic = /heic|heif/i.test(file.type) || /\.(heic|heif)$/i.test(file.name);
    if (isHeic) {
      showToast('Converting HEIC…');
      heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 })
        .then(out => readBlob(Array.isArray(out) ? out[0] : out))
        .catch(() => showToast("Couldn't read that HEIC — try JPG/PNG"));
      return;
    }
    if (!file.type || file.type.indexOf('image/') !== 0) { showToast('Please choose an image file.'); return; }
    readBlob(file);
  }, [readBlob, showToast]);

  const loadSample = useCallback((url) => {
    showToast('Loading sample…');
    fetch(url).then(r => { if (!r.ok) throw new Error('http'); return r.blob(); })
      .then(b => loadFromSrc(URL.createObjectURL(b)))
      .catch(() => loadFromSrc(SVG_FALLBACK));
  }, [loadFromSrc, showToast]);

  /* ---------- crop pointer ---------- */
  const onCropDown = (e) => {
    if (!imgRef.current) return;
    dragRef.current = { sx: e.clientX, sy: e.clientY, tx: cropRef.current.tx, ty: cropRef.current.ty };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onCropMove = (e) => {
    if (!dragRef.current) return;
    cropRef.current.tx = dragRef.current.tx + (e.clientX - dragRef.current.sx);
    cropRef.current.ty = dragRef.current.ty + (e.clientY - dragRef.current.sy);
    layoutCrop(); schedule();
  };
  const onCropUp = () => { dragRef.current = null; };
  const onZoom = (z) => { setZoom(z); cropRef.current.scale = z; layoutCrop(); schedule(); };

  /* ---------- export / share ---------- */
  const activeCanvas = () => (format === 'vip' && isFlipped) ? canvasBackRef.current : canvasRef.current;
  const currentFilename = () => {
    const slug = values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'builder';
    if (format === 'pfp') return 'hhgoa26-airmail-' + slug + '.png';
    if (format === 'poster') return 'hhgoa26-lineup-' + slug + '.png';
    return 'hhgoa26-vip-' + slug + (isFlipped ? '-back' : '-front') + '.png';
  };
  const triggerDownload = (blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = currentFilename();
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };
  const onDownload = () => {
    if (!imgRef.current) { showToast('Load a photo first.'); return; }
    activeCanvas().toBlob(b => { triggerDownload(b); showToast('Downloaded ✓'); }, 'image/png');
  };

  /* Share = download PNG + open X compose with caption pre-filled */
  const onShare = () => {
    if (!imgRef.current) { showToast('Load a photo first.'); return; }
    const win = window.open('', '_blank');           // synchronous → no popup block
    const text = caption;
    activeCanvas().toBlob(blob => {
      triggerDownload(blob);                          // 1 · save the graphic
      const intent = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text);
      if (win) win.location.href = intent;            // 2 · land on X, caption typed
      else window.open(intent, '_blank');
      showToast('PNG saved — attach it to your post ✓');
    }, 'image/png');
  };

  const setField = (k) => (e) => setFields(f => ({ ...f, [k]: e.target.value }));

  return (
    <div className="bg-studio min-h-screen overflow-x-hidden font-sans text-cream antialiased">
      <Ticker />
      <div className="mx-auto max-w-[1220px] px-5 pb-24 pt-8">
        <Header />
        <FormatStubs format={format} onChange={setFormat} />

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <UploadDeck
            hasImg={hasImg}
            showForm={format !== 'pfp'}
            dragOver={dragOver}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files && e.dataTransfer.files[0]); }}
            onPick={() => fileRef.current && fileRef.current.click()}
            onFile={handleFile}
            fileRef={fileRef}
            onSamplePhoto={() => loadSample(SAMPLE_PHOTO)}
            onSampleArt={() => loadSample(SAMPLE_ART)}
            cropper={{
              shape: cfg.shape, zoom, onZoom,
              imgElRef: cropImgRef, src: cropSrc, onImgLoad: layoutCrop,
              onDown: onCropDown, onMove: onCropMove, onUp: onCropUp,
            }}
            form={{
              fields,
              onField: setField,
              onShuffle: () => setFields(f => ({ ...f, title: randomTitle() })),
              onReroll: () => { setNonce(Math.random().toString(36).slice(2, 8)); showToast('New pass ID rolled ✓'); },
            }}
          />

          <ProofMat
            hasImg={hasImg} cfg={cfg} format={format}
            isFlipped={isFlipped} onFlip={() => setFlipped(f => !f)}
            caption={caption} onCaption={(e) => setCaption(e.target.value)}
            proofMeta={proofMeta}
            onDownload={onDownload} onShare={onShare}
            canvasRef={canvasRef} canvasBackRef={canvasBackRef}
          />
        </div>

        <footer className="mt-16 text-center font-mono text-[11px] uppercase tracking-[.12em] text-dim/45">
          Hacker House Goa · Oct 28–31 2026 · hhgoa.com · printed with <b className="text-punch">#FrameInGoa</b> · proof #{String(proofCount).padStart(3, '0')}
        </footer>
      </div>
      <Toast toast={toast} />
    </div>
  );
}