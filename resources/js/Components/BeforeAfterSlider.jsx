import { useState } from 'react';

export default function BeforeAfterSlider({ beforeImage, afterImage, title }) {
    const [position, setPosition] = useState(50);

    if (!beforeImage || !afterImage) {
        return null;
    }

    return (
        <div className="space-y-3">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-ivory-line bg-walnut select-none">
                <img
                    src={afterImage}
                    alt={`${title} — Depois`}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                >
                    <img
                        src={beforeImage}
                        alt={`${title} — Antes`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </div>

                <div
                    className="absolute top-0 bottom-0 w-0.5 bg-gold-bright shadow"
                    style={{ left: `${position}%` }}
                >
                    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gold-bright text-ink flex items-center justify-center font-bold text-xs shadow-lg">
                        &#8596;
                    </div>
                </div>

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-ink/80 text-cream text-xs font-mono uppercase">
                    Antes
                </span>
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-ink/80 text-gold-bright text-xs font-mono uppercase">
                    Depois
                </span>
            </div>

            <input
                type="range"
                min="5"
                max="95"
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={`Comparar antes e depois de ${title}`}
                className="w-full accent-gold cursor-pointer"
            />
        </div>
    );
}
