import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-card-bg border-t border-slate-200 py-8 px-6">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center
                            justify-between gap-6">

                {/* ── Brand ───────────────────────────────────────────────── */}
                <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary-blue flex items-center
                                    justify-center flex-shrink-0">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                            stroke="white" strokeWidth="2" strokeLinecap="round"
                            strokeLinejoin="round">
                            <rect x="2" y="7" width="20" height="14" rx="2" />
                            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                            <line x1="12" y1="12" x2="12" y2="16" />
                            <line x1="10" y1="14" x2="14" y2="14" />
                        </svg>
                    </div>
                    <div>
                        <span
                            className="text-[14px] font-bold text-text-primary tracking-tight"
                            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                        >
                            Jobs<span className="text-primary-blue">nde</span>
                        </span>
                        <p className="text-[11px] text-text-muted leading-tight">
                            Connecting Cameroonian talent with opportunities
                        </p>
                    </div>
                </div>

                {/* ── Links ───────────────────────────────────────────────── */}
                <div className="flex items-center gap-6">
                    {[
                        { label: 'About', to: '/about' },
                        { label: 'Privacy', to: '/privacy' },
                        { label: 'Contact', to: '/contact' },
                    ].map(({ label, to }) => (
                        <Link
                            key={to}
                            to={to}
                            className="text-[13px] text-text-secondary hover:text-primary-blue
                                       transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                </div>

                {/* ── Copyright ───────────────────────────────────────────── */}
                <p className="text-[12px] text-text-muted">
                    © {new Date().getFullYear()} Jobsnde
                </p>

            </div>
        </footer>
    );
};

export default Footer;