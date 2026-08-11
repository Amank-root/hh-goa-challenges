import {
    roundRect, stripes, dashed, barcode, star4, punchCircle, punchSlot,
    fitFont, palm, archPath, airmailFrame, stampArt, postmark, watermark, holoStrip,
} from './draw.js';

export function renderPfp(c, img, rect, pid) {
    const S = 1080;
    c.clearRect(0, 0, S, S);
    c.fillStyle = '#f3ecd8'; c.fillRect(0, 0, S, S);
    c.save(); c.fillStyle = 'rgba(15,61,44,.08)';
    for (let y = 18; y < S; y += 26) for (let x = 18; x < S; x += 26) { c.beginPath(); c.arc(x, y, 2, 0, 7); c.fill(); }
    c.restore();
    airmailFrame(c, S, S, 26);
    stampArt(c, 70, 64, 210, 250, -0.06);
    const cx = 540, cy = 620, r = 310;
    c.save(); c.fillStyle = '#ef1d76'; c.beginPath(); c.arc(cx + 16, cy + 12, r, 0, 7); c.fill(); c.restore();
    c.save(); c.fillStyle = '#f6c527'; c.beginPath(); c.arc(cx - 14, cy - 10, r, 0, 7); c.fill(); c.restore();
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.clip();
    if (img) c.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, cx - r, cy - r, r * 2, r * 2);
    else { c.fillStyle = '#123f2e'; c.fillRect(cx - r, cy - r, r * 2, r * 2); }
    c.restore();
    c.save(); c.strokeStyle = '#0f3d2c'; c.lineWidth = 14; c.beginPath(); c.arc(cx, cy, r + 7, 0, 7); c.stroke(); c.restore();
    c.save(); c.strokeStyle = '#f6c527'; c.lineWidth = 3; c.setLineDash([2, 10]); c.beginPath(); c.arc(cx, cy, r + 24, 0, 7); c.stroke(); c.restore();
    c.save(); c.translate(185, 470); c.rotate(-0.12);
    roundRect(c, -80, -34, 160, 68, 14); c.fillStyle = '#ef1d76'; c.fill();
    c.lineWidth = 4; c.strokeStyle = '#08150f'; c.stroke();
    c.fillStyle = '#f6c527'; c.font = '38px "Rozha One", serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('गोवा', 0, 5); c.restore();
    const p = pid('postcard');
    barcode(c, S - 330, S - 196, 250, 36, p, '#0f3d2c');
    c.save(); c.textAlign = 'right'; c.fillStyle = 'rgba(15,61,44,.75)'; c.font = '700 15px "JetBrains Mono", monospace';
    c.fillText('PAR AVION · AIR MAIL · ' + p, S - 80, S - 146); c.restore();
    postmark(c, 815, 215, 140, 'HACKER HOUSE GOA', '28 · 10 · 2026');
    c.fillStyle = '#f6c527'; c.fillRect(0, S - 118, S, 92);
    c.save(); c.fillStyle = '#08150f'; c.font = '700 24px "JetBrains Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('HACKER HOUSE GOA · OCT 28–31 2026 · #FRAMEINGOA', S / 2, S - 72); c.restore();
}

export function renderPoster(c, img, rect, v, pid) {
    const W = 1080, H = 1350, p = pid(v.upper + '|' + v.role + '|' + v.location);
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#0f3d2c'; c.fillRect(0, 0, W, H);
    c.save(); c.translate(540, 830); c.fillStyle = 'rgba(246,197,39,.09)';
    for (let i = 0; i < 20; i++) { const a0 = i * (Math.PI / 10); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1400, a0, a0 + Math.PI / 20); c.closePath(); c.fill(); }
    c.restore();
    stripes(c, 0, 0, W, H, '#ffffff', .03, 26, 2);
    star4(c, 80, 90, 20, '#f6c527'); star4(c, W - 80, 90, 20, '#f6c527');
    star4(c, 80, 1210, 16, '#ef1d76'); star4(c, W - 80, 1210, 16, '#ef1d76');
    c.save(); c.textAlign = 'center';
    c.fillStyle = '#f3ecd8'; c.font = '74px "Anton", sans-serif'; c.fillText('HACKER HOUSE', 540, 120);
    c.fillStyle = '#ef1d76'; c.font = '52px "Rozha One", serif'; c.fillText('गोवा', 540, 186);
    c.restore();
    dashed(c, 120, 218, W - 120, 218, 'rgba(243,236,216,.5)', [3, 9], 2.5);
    c.save(); c.textAlign = 'center'; c.fillStyle = '#f6c527'; c.font = '700 22px "JetBrains Mono", monospace';
    c.fillText('PRESENTS · THE BUILDER LINEUP · ONE NIGHT ONLY', 540, 256); c.restore();
    const aw = 380, ah = 470, ax = 540 - aw / 2, ay = 282;
    c.save(); c.fillStyle = '#ef1d76'; archPath(c, ax + 14, ay + 10, aw, ah); c.fill(); c.restore();
    c.save(); c.fillStyle = '#f6c527'; archPath(c, ax - 12, ay - 8, aw, ah); c.fill(); c.restore();
    c.save(); archPath(c, ax, ay, aw, ah); c.clip();
    if (img) c.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, ax, ay, aw, ah);
    else { c.fillStyle = '#123f2e'; c.fillRect(ax, ay, aw, ah); }
    c.restore();
    c.save(); archPath(c, ax, ay, aw, ah); c.lineWidth = 10; c.strokeStyle = '#0f3d2c'; c.stroke(); c.restore();
    c.save(); c.textAlign = 'center';
    c.fillStyle = 'rgba(243,236,216,.85)'; c.font = '700 24px "JetBrains Mono", monospace'; c.fillText('— FEATURING —', 540, 812);
    c.fillStyle = '#f6c527'; fitFont(c, '', 116, 36, '"Anton", sans-serif', v.upper, 960);
    c.fillText(v.upper, 540, 912);
    const nw = c.measureText(v.upper).width;
    c.fillStyle = '#ef1d76'; c.fillRect(540 - nw / 2, 930, nw, 10);
    c.fillStyle = 'rgba(243,236,216,.85)'; c.font = '700 20px "JetBrains Mono", monospace'; c.fillText('SUPPORTED BY', 540, 982);
    c.fillStyle = '#ef1d76'; fitFont(c, '700', 34, 18, '"JetBrains Mono", monospace', (v.role + ' · ' + v.location).toUpperCase(), 900);
    c.fillText((v.role + ' · ' + v.location).toUpperCase(), 540, 1024);
    c.fillStyle = '#f3ecd8'; c.font = '500 22px "JetBrains Mono", monospace';
    c.fillText('SPECIAL GUEST: ' + v.title.toUpperCase(), 540, 1064);
    c.restore();
    c.save();
    c.fillStyle = '#ef1d76'; c.beginPath(); c.arc(540, 1188, 86, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = '#f6c527'; c.lineWidth = 6; c.beginPath(); c.arc(540, 1188, 102, Math.PI, 0); c.stroke();
    c.strokeStyle = 'rgba(243,236,216,.5)'; c.lineWidth = 3;
    for (let wv = 0; wv < 3; wv++) {
        c.beginPath();
        for (let x = 140; x <= 940; x += 10) { const yy = 1206 + wv * 14 + Math.sin(x / 26 + wv) * 4; if (x === 140) c.moveTo(x, yy); else c.lineTo(x, yy); }
        c.stroke();
    }
    palm(c, 170, 1246, 1.7, '#081a13'); palm(c, 905, 1246, 1.5, '#081a13'); palm(c, 795, 1252, 0.9, '#081a13');
    c.restore();
    c.fillStyle = '#081a13'; c.fillRect(0, 1250, W, 100);
    dashed(c, 0, 1250, W, 1250, 'rgba(243,236,216,.6)', [14, 10], 3);
    punchCircle(c, 0, 1250, 14); punchCircle(c, W, 1250, 14);
    barcode(c, 80, 1278, 300, 44, p, '#f3ecd8');
    c.save(); c.textAlign = 'right';
    c.fillStyle = '#f6c527'; c.font = '700 20px "JetBrains Mono", monospace'; c.fillText('PASS ID: ' + p, W - 80, 1300);
    c.fillStyle = 'rgba(243,236,216,.75)'; c.font = '500 16px "JetBrains Mono", monospace'; c.fillText('#FrameInGoa · hhgoa.com', W - 80, 1330);
    c.restore();
}

function vipTop(c) {
    c.save(); c.lineCap = 'round';
    c.strokeStyle = '#ef1d76'; c.lineWidth = 46;
    c.beginPath(); c.moveTo(330, -16); c.lineTo(516, 140); c.stroke();
    c.beginPath(); c.moveTo(750, -16); c.lineTo(564, 140); c.stroke();
    c.strokeStyle = 'rgba(243,236,216,.8)'; c.lineWidth = 3; c.setLineDash([14, 10]);
    c.beginPath(); c.moveTo(330, -16); c.lineTo(516, 140); c.stroke();
    c.beginPath(); c.moveTo(750, -16); c.lineTo(564, 140); c.stroke();
    c.restore();
    c.save(); roundRect(c, 500, 130, 80, 54, 12); c.fillStyle = '#d8d8d0'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#08150f'; c.stroke();
    c.beginPath(); c.arc(540, 204, 16, 0, 7); c.lineWidth = 10; c.strokeStyle = '#d8d8d0'; c.stroke(); c.restore();
}

export function renderVipFront(c, img, rect, v, pid) {
    const W = 1080, H = 1620, p = pid(v.upper + '|' + v.role + '|' + v.location);
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#071f16'; c.fillRect(0, 0, W, H);
    watermark(c, W, H);
    vipTop(c);
    roundRect(c, 60, 250, W - 120, 1310, 36); c.fillStyle = '#0f3d2c'; c.fill();
    c.save(); roundRect(c, 60, 250, W - 120, 1310, 36); c.clip();
    c.fillStyle = '#f6c527'; c.fillRect(60, 250, 110, 1310);
    c.save(); c.beginPath(); c.rect(60, 250, 110, 70); c.rect(60, 1490, 110, 70); c.clip();
    c.strokeStyle = '#08150f'; c.lineWidth = 12;
    for (let d = -40; d < 220; d += 30) {
        c.beginPath(); c.moveTo(40 + d, 330); c.lineTo(120 + d, 240); c.stroke();
        c.beginPath(); c.moveTo(40 + d, 1570); c.lineTo(120 + d, 1480); c.stroke();
    }
    c.restore();
    c.save(); c.translate(118, 905); c.rotate(-Math.PI / 2); c.fillStyle = '#08150f';
    c.font = '700 40px "JetBrains Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('VIP ✦ ALL ACCESS  VIP ✦ ALL ACCESS', 0, 0); c.restore();
    c.restore();
    roundRect(c, 60, 250, W - 120, 1310, 36); c.strokeStyle = '#f6c527'; c.lineWidth = 5; c.stroke();
    punchSlot(c, 540, 300, 140, 36, '#f6c527');
    c.save(); c.translate(600, 650); c.rotate(-0.06);
    c.save(); c.fillStyle = 'rgba(0,0,0,.45)'; roundRect(c, -221, -254, 470, 560, 10); c.fill(); c.restore();
    roundRect(c, -235, -270, 470, 560, 10); c.fillStyle = '#f3ecd8'; c.fill();
    c.save(); roundRect(c, -205, -240, 410, 410, 8); c.clip();
    if (img) c.drawImage(img, rect.sx, rect.sy, rect.sw, rect.sh, -205, -240, 410, 410);
    else { c.fillStyle = '#123f2e'; c.fillRect(-205, -240, 410, 410); }
    c.restore();
    c.fillStyle = '#08150f'; c.font = '700 22px "JetBrains Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('HH GOA 26 · OCT 28–31', 0, 208);
    c.fillStyle = '#ef1d76'; c.font = '30px "Rozha One", serif'; c.fillText('गोवा', 0, 250);
    c.save(); c.fillStyle = 'rgba(246,197,39,.8)'; c.translate(-215, -262); c.rotate(-0.8); c.fillRect(-55, -14, 110, 28); c.restore();
    c.save(); c.fillStyle = 'rgba(246,197,39,.8)'; c.translate(215, -262); c.rotate(0.8); c.fillRect(-55, -14, 110, 28); c.restore();
    c.restore();
    c.save(); c.textAlign = 'center';
    c.fillStyle = '#f3ecd8'; fitFont(c, '', 84, 40, '"Anton", sans-serif', v.upper, 800);
    c.fillText(v.upper, 595, 1040);
    const t = v.title.toUpperCase(); c.font = '700 24px "JetBrains Mono", monospace';
    const tw = c.measureText(t).width, pw = Math.min(tw + 70, 800);
    roundRect(c, 595 - pw / 2, 1070, pw, 60, 30); c.fillStyle = '#ef1d76'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#08150f'; c.stroke();
    c.fillStyle = '#f3ecd8'; c.textBaseline = 'middle'; c.fillText(t, 595, 1101);
    c.textBaseline = 'alphabetic';
    c.fillStyle = '#f6c527'; c.font = '700 20px "JetBrains Mono", monospace';
    c.fillText('CLEARANCE: BEACH ROOT ACCESS ✦ ZONE HH-26', 595, 1178);
    c.restore();
    holoStrip(c, 210, 1205, 790, 30);
    c.save(); c.font = '500 20px "JetBrains Mono", monospace'; c.textAlign = 'left';
    c.fillStyle = 'rgba(243,236,216,.6)'; c.fillText('X / TWITTER', 210, 1290); c.fillText('GITHUB', 610, 1290);
    c.fillStyle = '#f3ecd8'; c.fillText(v.handle, 210, 1318); c.fillText(v.github, 610, 1318);
    c.fillStyle = 'rgba(243,236,216,.6)'; c.fillText('LINKEDIN', 210, 1362); c.fillText('BASED IN', 610, 1362);
    c.fillStyle = '#f3ecd8'; c.fillText(v.linkedin, 210, 1390); c.fillText(v.location, 610, 1390);
    c.restore();
    barcode(c, 210, 1440, 430, 52, p, '#f3ecd8');
    c.save(); c.textAlign = 'right';
    c.fillStyle = '#f6c527'; c.font = '700 22px "JetBrains Mono", monospace'; c.fillText('PASS ID: ' + p, 1000, 1466);
    c.fillStyle = '#ef1d76'; c.font = '700 16px "JetBrains Mono", monospace'; c.fillText('#FrameInGoa · hhgoa.com', 1000, 1494);
    c.restore();
}

export function renderVipBack(c, v, pid) {
    const W = 1080, H = 1620, p = pid(v.upper + '|' + v.role + '|' + v.location);
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#071f16'; c.fillRect(0, 0, W, H);
    watermark(c, W, H);
    vipTop(c);
    roundRect(c, 60, 250, W - 120, 1310, 36); c.fillStyle = '#0f3d2c'; c.fill();
    roundRect(c, 60, 250, W - 120, 1310, 36); c.strokeStyle = '#f6c527'; c.lineWidth = 5; c.stroke();
    punchSlot(c, 540, 300, 140, 36, '#f6c527');
    c.save(); c.textAlign = 'center';
    c.fillStyle = '#f6c527'; c.font = '230px "Rozha One", serif'; c.fillText('गोवा', 548, 668);
    c.fillStyle = '#ef1d76'; c.fillText('गोवा', 540, 660);
    c.fillStyle = '#f6c527'; c.font = '700 30px "JetBrains Mono", monospace'; c.fillText('HACKER HOUSE GOA', 540, 810);
    c.restore();
    dashed(c, 140, 850, W - 140, 850, 'rgba(243,236,216,.35)', [4, 10], 2.5);
    c.save(); c.textAlign = 'center'; c.fillStyle = '#f3ecd8'; c.font = '58px "Anton", sans-serif';
    c.fillText('LESS NOISE.', 540, 925); c.fillText('MORE SIGNAL.', 540, 990); c.restore();
    dashed(c, 140, 1030, W - 140, 1030, 'rgba(243,236,216,.35)', [4, 10], 2.5);
    c.save(); c.textAlign = 'center'; c.fillStyle = 'rgba(243,236,216,.75)'; c.font = '500 20px "JetBrains Mono", monospace';
    c.fillText('1 · BUILD IN PUBLIC', 540, 1085);
    c.fillText('2 · SHIP FROM PARADISE', 540, 1125);
    c.fillText('3 · IF LOST, RETURN TO NEAREST HACKER', 540, 1165);
    c.restore();
    holoStrip(c, 210, 1210, 660, 30);
    barcode(c, 210, 1440, 430, 52, p, '#f3ecd8');
    c.save(); c.textAlign = 'right';
    c.fillStyle = '#f6c527'; c.font = '700 22px "JetBrains Mono", monospace'; c.fillText('PASS ID: ' + p, 1000, 1466);
    c.fillStyle = '#ef1d76'; c.font = '700 16px "JetBrains Mono", monospace'; c.fillText('#FrameInGoa', 1000, 1494);
    c.restore();
}