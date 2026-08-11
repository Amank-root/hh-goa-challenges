const SEQ = 'FRAME YOUR गोवा ✦ HACKER HOUSE GOA ✦ OCT 28–31 2026 ✦ #FRAMEINGOA ✦ LESS NOISE · MORE SIGNAL ✦ BUILD IN GOA · SHIP FROM PARADISE ✦\u00a0';

export default function Ticker() {
    return (
        <div className="overflow-hidden border-b-[3px] border-ink bg-punch">
            <div className="ticker-track">
                <span className="whitespace-nowrap py-2 font-mono text-[11px] font-bold tracking-[.16em] text-cream">{SEQ.repeat(3)}</span>
                <span className="whitespace-nowrap py-2 font-mono text-[11px] font-bold tracking-[.16em] text-cream">{SEQ.repeat(3)}</span>
            </div>
        </div>
    );
}