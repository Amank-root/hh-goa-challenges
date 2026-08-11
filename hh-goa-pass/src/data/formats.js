// export const FORMATS = {
//   pfp: {
//     maxW: 440, hasBack: false, shape: 'round',
//     label: '📮 A · Airmail PFP', sub: 'postcard profile pic',
//     desc: '📮 Format A — Airmail Postcard PFP. Your portrait in a riso-offset circle, wrapped in an air-mail border with a perforated GOA stamp and a live postmark. 1080×1080, made to be your X profile picture.',
//   },
//   poster: {
//     maxW: 470, hasBack: false, shape: 'square',
//     label: '🎪 B · Lineup Poster', sub: "you're the headliner",
//     desc: '🎪 Format B — Lineup Poster. You are the headliner: festival-poster treatment with sunburst rays, arched artist photo, palm-line sunset and a perforated ticket foot. 1080×1350, made for the feed.',
//   },
//   vip: {
//     maxW: 420, hasBack: true, shape: 'square',
//     label: '🔑 C · VIP Laminate', sub: 'all-access, front+back',
//     desc: '🔑 Format C — VIP Laminate. Backstage all-access badge: lanyard strap, punched slot, taped polaroid, holo strip and a real barcode. Front + back — flip it. 1080×1620.',
//   },
// };

// export const SAMPLE_PHOTO = 'https://image.qwenlm.ai/public_source/36d74ffd-ac65-4ed1-901b-1462bdb9fbb9/1c6dd7d1b-21e9-4e50-9386-ea439c29234b.png';
// export const SAMPLE_ART = 'https://image.qwenlm.ai/public_source/36d74ffd-ac65-4ed1-901b-1462bdb9fbb9/1a244250a-c5c5-4dfa-a3a7-4963f69a2cf2.png';

// export const SVG_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
//   '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">' +
//   '<rect width="900" height="900" fill="#17513a"/><circle cx="710" cy="170" r="110" fill="#f6c527"/>' +
//   '<path d="M0 640 Q230 560 450 640 T900 620 V900 H0 Z" fill="#0f3d2c"/>' +
//   '<path d="M255 900 Q260 700 450 690 Q640 700 645 900 Z" fill="#6b4fd8"/>' +
//   '<rect x="392" y="540" width="116" height="130" rx="42" fill="#c98a5b"/>' +
//   '<circle cx="450" cy="430" r="150" fill="#c98a5b"/>' +
//   '<path d="M300 420 Q300 268 450 266 Q600 268 600 420 Q596 338 450 334 Q304 338 300 420 Z" fill="#171310"/>' +
//   '<circle cx="400" cy="440" r="14" fill="#171310"/><circle cx="505" cy="440" r="14" fill="#171310"/>' +
//   '<path d="M400 505 Q450 548 505 505" stroke="#171310" stroke-width="12" fill="none" stroke-linecap="round"/></svg>'
// );


export const FORMATS = {
    pfp: {
        maxW: 440, hasBack: false, shape: 'round',
        label: '📮 A · Airmail PFP', sub: 'postcard profile pic',
        desc: '📮 Format A — Airmail Postcard PFP. Your portrait in a riso-offset circle, wrapped in an air-mail border with a perforated GOA stamp and a live postmark. 1080×1080, made to be your X profile picture.',
    },
    poster: {
        maxW: 470, hasBack: false, shape: 'square',
        label: '🎪 B · Lineup Poster', sub: "you're the headliner",
        desc: '🎪 Format B — Lineup Poster. You are the headliner: festival-poster treatment with sunburst rays, arched artist photo, palm-line sunset and a perforated ticket foot. 1080×1350, made for the feed.',
    },
    vip: {
        maxW: 420, hasBack: true, shape: 'square',
        label: '🔑 C · VIP Laminate', sub: 'all-access, front+back',
        desc: '🔑 Format C — VIP Laminate. Backstage all-access badge: lanyard strap, punched slot, taped polaroid, holo strip and a real barcode. Front + back — flip it. 1080×1620.',
    },
};

export const SAMPLE_PHOTO = 'https://image.qwenlm.ai/public_source/36d74ffd-ac65-4ed1-901b-1462bdb9fbb9/1c6dd7d1b-21e9-4e50-9386-ea439c29234b.png';
export const SAMPLE_ART = 'https://image.qwenlm.ai/public_source/36d74ffd-ac65-4ed1-901b-1462bdb9fbb9/1a244250a-c5c5-4dfa-a3a7-4963f69a2cf2.png';

export const SVG_FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="900" viewBox="0 0 900 900">' +
    '<rect width="900" height="900" fill="#17513a"/><circle cx="710" cy="170" r="110" fill="#f6c527"/>' +
    '<path d="M0 640 Q230 560 450 640 T900 620 V900 H0 Z" fill="#0f3d2c"/>' +
    '<path d="M255 900 Q260 700 450 690 Q640 700 645 900 Z" fill="#6b4fd8"/>' +
    '<rect x="392" y="540" width="116" height="130" rx="42" fill="#c98a5b"/>' +
    '<circle cx="450" cy="430" r="150" fill="#c98a5b"/>' +
    '<path d="M300 420 Q300 268 450 266 Q600 268 600 420 Q596 338 450 334 Q304 338 300 420 Z" fill="#171310"/>' +
    '<circle cx="400" cy="440" r="14" fill="#171310"/><circle cx="505" cy="440" r="14" fill="#171310"/>' +
    '<path d="M400 505 Q450 548 505 505" stroke="#171310" stroke-width="12" fill="none" stroke-linecap="round"/></svg>'
);