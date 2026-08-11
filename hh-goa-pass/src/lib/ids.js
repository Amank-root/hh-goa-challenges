export const ADJ = ['Binary', 'Async', 'Terminal', 'Recursive', 'Kernel', 'Latency', 'Neural', 'Quantum', 'Serverless', 'Distributed', 'Nocturnal', 'Caffeinated', 'Stateless', 'Idempotent', 'Sunburnt', 'Offline-First', 'Merge-Conflict', 'Full-Stack', 'Zero-Day', 'Analog'];
export const NOUN = ['Beachcomber', 'Wizard', 'Custodian', 'Vagabond', 'Alchemist', 'Nomad', 'Gardener', 'Smith', 'Whisperer', 'Pirate', 'Monk', 'Architect', 'Tinkerer', 'Sherpa', 'Ranger', 'Cartographer', 'Deckhand'];

export const randomTitle = () =>
    ADJ[(Math.random() * ADJ.length) | 0] + ' ' + NOUN[(Math.random() * NOUN.length) | 0];

export function seedRng(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
        h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
        h = (h << 13) | (h >>> 19);
    }
    return function () {
        h = Math.imul(h ^ (h >>> 16), 2246822507);
        h = Math.imul(h ^ (h >>> 13), 3266489909);
        h ^= h >>> 16;
        return (h >>> 0) / 4294967296;
    };
}

export const makePassId = (nonce) => (seed) => {
    const r = seedRng((seed || 'HHGOA2026') + '::' + nonce);
    const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'HH26-';
    for (let i = 0; i < 5; i++) out += ch[(r() * ch.length) | 0];
    return out;
};