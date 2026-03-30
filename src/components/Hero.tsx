import React from 'react';
import { Search, MapPin, Briefcase, ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
    return (
        <section className="relative min-h-[600px] flex items-center justify-center py-24 px-6 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000" 
                    alt="City Background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/90 via-secondary-blue/80 to-primary-green/70 mix-blend-multiply opacity-90"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight drop-shadow-md">
                    <span className="block text-accent-green">3,000+</span> Browse Jobs
                </h1>
                <p className="text-white/90 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-medium drop-shadow-sm">
                    Find Jobs, Employment & Career Opportunities in Cameroon
                </p>

                {/* Search Bar Container */}
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl shadow-2xl border border-white/20 max-w-5xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-stretch bg-white rounded-2xl shadow-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
                        <div className="flex-1 flex items-center px-4 py-4 lg:py-0">
                            <Search className="text-secondary-blue mr-3 shrink-0" size={22} />
                            <input 
                                type="text" 
                                placeholder="What are you looking for?" 
                                className="w-full py-4 outline-none text-text-primary font-medium placeholder:text-text-muted" 
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4 py-4 lg:py-0">
                            <MapPin className="text-secondary-blue mr-3 shrink-0" size={22} />
                            <select className="w-full py-4 bg-transparent outline-none text-text-secondary font-medium appearance-none cursor-pointer">
                                <option value="">All Regions</option>
                                <option value="LITTORAL">Littoral (Douala)</option>
                                <option value="CENTRE">Centre (Yaoundé)</option>
                                <option value="WEST">West (Bafoussam)</option>
                                <option value="SOUTH_WEST">South West (Buea)</option>
                                <option value="NORTH_WEST">North West (Bamenda)</option>
                            </select>
                        </div>
                        <div className="flex-1 flex items-center px-4 py-4 lg:py-0">
                            <Briefcase className="text-secondary-blue mr-3 shrink-0" size={22} />
                            <select className="w-full py-4 bg-transparent outline-none text-text-secondary font-medium appearance-none cursor-pointer">
                                <option value="">Choose a category...</option>
                                <option value="DEVELOPER">Developer</option>
                                <option value="TECHNOLOGY">Technology</option>
                                <option value="ACCOUNTING">Accounting</option>
                                <option value="MEDICAL">Medical</option>
                            </select>
                        </div>
                        <button className="bg-primary-green hover:bg-accent-green text-white px-10 py-5 font-extrabold transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2">
                            Search <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Trending Keywords */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-white/80 text-sm">
                    <span className="font-bold text-accent-green uppercase tracking-wider flex items-center gap-2">
                        <TrendingUp size={16} /> Trending Keywords:
                    </span>
                    {['Developer', 'Design', 'It company', 'Media', 'New', 'Jobs', 'Working', 'Medicia'].map(kw => (
                        <span key={kw} className="hover:text-white cursor-pointer transition-colors underline decoration-white/30 underline-offset-4">{kw}</span>
                    ))}
                </div>
            </div>
        </section>
    );
};

const TrendingUp: React.FC<{ size?: number }> = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
);

export default Hero;
