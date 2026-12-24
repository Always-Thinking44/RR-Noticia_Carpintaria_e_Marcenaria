export default function DovetailDivider({ wide = false, className = '' }) {
    return (
        <div className={`w-full text-teak ${className}`} aria-hidden="true">
            <svg
                viewBox={wide ? '0 0 800 14' : '0 0 600 14'}
                className="w-full h-3.5"
                preserveAspectRatio="none"
            >
                <path
                    d={
                        wide
                            ? 'M0 12 H180 L188 2 H212 L220 12 H580 L588 2 H612 L620 12 H800'
                            : 'M0 12 H110 L118 2 H142 L150 12 H280 L288 2 H312 L320 12 H450 L458 2 H482 L490 12 H600'
                    }
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                />
            </svg>
        </div>
    );
}
