import { seedRng } from './ids.js';

export function roundRect(c, x, y, w, h, r) {
    if (typeof r === 'number') r = { tl: r, tr: r, br: r, bl: r };
    c.beginPath();
    c.moveTo(x + r.tl, y); c.lineTo(x + w - r.tr, y); c.arcTo(x + w, y, x + w, y + r.tr, r.tr);
    c.lineTo(x + w, y + h - r.br); c.arcTo(x + w, y + h, x + w - r.br, y + h, r.br);
    c.lineTo(x + r.bl, y + h); c.arcTo(x, y + h, x, y + h - r.bl, r.bl);
    c.lineTo(x, y + r.tl); c.arcTo(x, y, x + r.tl, y, r.tl); c.closePath();
}

export function stripes(c, x, y, w, h, col, a, sp, lw) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = col; c.globalAlpha = a; c.lineWidth = lw;
    const d = Math.sqrt(w * w + h * h) * 1.5;
    c.translate(x + w / 2, y + h / 2); c.rotate(Math.PI / 4);
    for (let i = -d; i < d; i += sp) { c.beginPath(); c.moveTo(i, -d); c.lineTo(i, d); c.stroke(); }
    c.restore();
}

export function dashed(c, x1, y1, x2, y2, col, dash, lw) {
    c.save(); c.strokeStyle = col; c.lineWidth = lw || 3; c.setLineDash(dash || [10, 8]);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
}

export function barcode(c, x, y, w, h, seed, col) {
    const r = seedRng(seed);
    let cx = x;
    c.save(); c.fillStyle = col;
    while (cx < x + w) {
        const bw = 2 + ((r() * 4) | 0);
        if (r() > 0.32) c.fillRect(cx, y, bw, h);
        cx += bw + 1 + ((r() * 3) | 0);
    }
    c.restore();
}

export function star4(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.fillStyle = col; c.beginPath();
    c.moveTo(0, -s); c.quadraticCurveTo(s * .18, -s * .18, s, 0); c.quadraticCurveTo(s * .18, s * .18, 0, s);
    c.quadraticCurveTo(-s * .18, s * .18, -s, 0); c.quadraticCurveTo(-s * .18, -s * .18, 0, -s);
    c.fill(); c.restore();
}

export function punchCircle(c, cx, cy, r) {
    c.save(); c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill(); c.restore();
}

export function punchSlot(c, cx, cy, w, h, grommet) {
    const r = h / 2;
    c.save(); c.globalCompositeOperation = 'destination-out';
    roundRect(c, cx - w / 2, cy - r, w, h, r); c.fill(); c.restore();
    if (grommet) { c.save(); roundRect(c, cx - w / 2, cy - r, w, h, r); c.lineWidth = 6; c.strokeStyle = grommet; c.stroke(); c.restore(); }
}

export function arcTextTop(c, text, cx, cy, rad, ls) {
    ls = ls || 0; c.save(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const chars = text.split(''), widths = chars.map(ch => c.measureText(ch).width + ls);
    const total = widths.reduce((a, w) => a + w, 0) / rad; let ang = -total / 2;
    c.translate(cx, cy);
    for (let i = 0; i < chars.length; i++) {
        const ca = widths[i] / rad; ang += ca / 2;
        c.save(); c.rotate(ang); c.translate(0, -rad); c.fillText(chars[i], 0, 0); c.restore();
        ang += ca / 2;
    }
    c.restore();
}

export function arcTextBottom(c, text, cx, cy, rad, ls) {
    ls = ls || 0; c.save(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    const chars = text.split(''), widths = chars.map(ch => c.measureText(ch).width + ls);
    const total = widths.reduce((a, w) => a + w, 0) / rad; let ang = Math.PI + total / 2;
    c.translate(cx, cy);
    for (let i = 0; i < chars.length; i++) {
        const ca = widths[i] / rad; ang -= ca / 2;
        c.save(); c.rotate(ang); c.translate(0, -rad); c.rotate(Math.PI); c.fillText(chars[i], 0, 0); c.restore();
        ang -= ca / 2;
    }
    c.restore();
}

export function fitFont(c, weight, size, minSize, family, text, maxW) {
    let s = size; c.font = (weight ? weight + ' ' : '') + s + 'px ' + family;
    while (c.measureText(text).width > maxW && s > minSize) {
        s -= 2; c.font = (weight ? weight + ' ' : '') + s + 'px ' + family;
    }
    return s;
}

export function palm(c, x, y, s, col) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col;
    c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-2, -40, 4, -78); c.lineTo(14, -76); c.quadraticCurveTo(10, -38, 10, 0); c.closePath(); c.fill();
    c.translate(9, -80);
    for (let a = -2.6; a <= 1.0; a += 0.6) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(34, 0, 34, 10, 0, 0, Math.PI * 2); c.fill(); c.restore(); }
    c.beginPath(); c.arc(-2, 4, 6, 0, 7); c.arc(8, 6, 6, 0, 7); c.fill();
    c.restore();
}

export function archPath(c, x, y, w, h) {
    const r = w / 2;
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + r); c.arc(x + r, y + r, r, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath();
}

export function airmailFrame(c, W, H, t) {
    let i = 0, x, y;
    c.save(); c.beginPath(); c.rect(0, 0, W, t); c.rect(0, H - t, W, t); c.clip();
    for (x = -t * 2; x < W + t * 2; x += 44) {
        c.fillStyle = (i++ % 2) ? '#ef1d76' : '#0f3d2c';
        c.beginPath(); c.moveTo(x, t); c.lineTo(x + 16, 0); c.lineTo(x + 36, 0); c.lineTo(x + 20, t); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(x, H); c.lineTo(x + 16, H - t); c.lineTo(x + 36, H - t); c.lineTo(x + 20, H); c.closePath(); c.fill();
    }
    c.restore();
    c.save(); c.beginPath(); c.rect(0, 0, t, H); c.rect(W - t, 0, t, H); c.clip();
    i = 0;
    for (y = -t * 2; y < H + t * 2; y += 44) {
        c.fillStyle = (i++ % 2) ? '#ef1d76' : '#0f3d2c';
        c.beginPath(); c.moveTo(0, y); c.lineTo(t, y + 16); c.lineTo(t, y + 36); c.lineTo(0, y + 20); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(W, y); c.lineTo(W - t, y + 16); c.lineTo(W - t, y + 36); c.lineTo(W, y + 20); c.closePath(); c.fill();
    }
    c.restore();
}

export function stampArt(c, x, y, w, h, rot) {
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot);
    c.fillStyle = '#f7f1de'; c.fillRect(-w / 2, -h / 2, w, h);
    c.save(); c.globalCompositeOperation = 'destination-out';
    for (let p = -w / 2; p <= w / 2; p += 21) { c.beginPath(); c.arc(p, -h / 2, 6, 0, 7); c.fill(); c.beginPath(); c.arc(p, h / 2, 6, 0, 7); c.fill(); }
    for (let p = -h / 2; p <= h / 2; p += 21) { c.beginPath(); c.arc(-w / 2, p, 6, 0, 7); c.fill(); c.beginPath(); c.arc(w / 2, p, 6, 0, 7); c.fill(); }
    c.restore();
    c.strokeStyle = '#0f3d2c'; c.lineWidth = 3; c.strokeRect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24);
    c.save(); c.beginPath(); c.rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24); c.clip();
    c.fillStyle = '#f6c527'; c.beginPath(); c.arc(8, -14, 32, 0, 7); c.fill();
    c.fillStyle = '#0f3d2c'; c.fillRect(-w / 2 + 12, 30, w - 24, 7); c.fillRect(-w / 2 + 12, 45, w - 24, 5);
    palm(c, -14, 34, 0.85, '#0f3d2c');
    c.restore();
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#ef1d76'; c.font = '700 21px "JetBrains Mono", monospace'; c.fillText('GOA', -w / 2 + 20, -h / 2 + 40);
    c.fillStyle = '#0f3d2c'; c.font = '700 15px "JetBrains Mono", monospace'; c.fillText('INDIA · 26', -w / 2 + 20, -h / 2 + 62);
    c.restore();
}

export function postmark(c, cx, cy, r, t1, t2) {
    c.save(); c.strokeStyle = 'rgba(8,21,15,.9)'; c.fillStyle = 'rgba(8,21,15,.9)';
    c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    c.lineWidth = 2.5; c.beginPath(); c.arc(cx, cy, r - 9, 0, 7); c.stroke();
    c.font = '700 22px "JetBrains Mono", monospace';
    arcTextTop(c, t1, cx, cy, r - 38, 2);
    c.font = '700 24px "JetBrains Mono", monospace';
    arcTextBottom(c, t2, cx, cy, r - 14, 3);
    c.font = '38px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🌴', cx, cy);
    c.lineWidth = 3.5;
    for (let i = 0; i < 4; i++) {
        const y = cy - 54 + i * 36;
        c.beginPath();
        for (let x = cx - r - 330; x < cx - r + 30; x += 8) {
            const yy = y + Math.sin(x / 17) * 6;
            if (x <= cx - r - 330 + 8) c.moveTo(x, yy); else c.lineTo(x, yy);
        }
        c.stroke();
    }
    c.restore();
}

export function watermark(c, W, H) {
    c.save(); c.translate(W / 2, H / 2); c.rotate(-0.5);
    c.fillStyle = 'rgba(243,236,216,.05)'; c.font = '700 26px "JetBrains Mono", monospace'; c.textAlign = 'center';
    for (let y = -960; y <= 960; y += 110) {
        for (let x = -780; x <= 780; x += 520) { c.fillText('ALL ACCESS ✦', x + (((y / 110) % 2) ? 260 : 0), y); }
    }
    c.restore();
}

export function holoStrip(c, x, y, w, h) {
    const g = c.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#f6c527'); g.addColorStop(.35, '#ef1d76'); g.addColorStop(.65, '#f6c527'); g.addColorStop(1, '#ef1d76');
    c.save(); roundRect(c, x, y, w, h, h / 2); c.fillStyle = g; c.fill();
    c.clip(); c.globalAlpha = .35; c.fillStyle = '#ffffff';
    for (let i = -1; i < 5; i++) {
        c.beginPath(); c.moveTo(x + i * (w / 4), y + h); c.lineTo(x + i * (w / 4) + 22, y);
        c.lineTo(x + i * (w / 4) + 44, y); c.lineTo(x + i * (w / 4) + 22, y + h); c.closePath(); c.fill();
    }
    c.restore();
    c.save(); c.globalAlpha = .85; c.fillStyle = '#08150f'; c.font = '700 13px "JetBrains Mono", monospace';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('AUTHENTIC ✦ 2026 ✦ AUTHENTIC  2026 ✦ AUTHENTIC', x + w / 2, y + h / 2 + 1); c.restore();
}

export function drawPhoto(c, img, rect, shape, x, y, w, h, r) {
    c.save();
    if (shape === 'circle') { c.beginPath(); c.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2); c.clip(); }
    else { roundRect(c, x, y, w, h, r || 18); c.clip(); }
    if (img) c.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, x, y, w, h);
    else { c.fillStyle = '#123f2e'; c.fillRect(x, y, w, h); }
    c.restore();
}