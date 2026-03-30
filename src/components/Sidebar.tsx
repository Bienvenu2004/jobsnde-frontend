import React from 'react';
import { ChevronRight, Bookmark, TrendingUp, Info } from 'lucide-react';

const Sidebar: React.FC = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Job Spotlight Card */}
            <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 shadow-md relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4">
                    <Bookmark size={20} className="text-secondary-blue opacity-50 group-hover:opacity-100 transition-opacity cursor-pointer" />
                </div>
                <h3 className="text-primary-blue font-bold text-lg mb-4 flex items-center gap-2">
                    Job Spotlight
                </h3>
                <div className="flex flex-col gap-4">
                    <img 
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                        alt="Spotlight" 
                        className="w-full h-40 object-cover rounded-xl"
                    />
                    <div>
                        <h4 className="font-bold text-text-primary group-hover:text-primary-blue transition-colors">Tech Companies in Douala</h4>
                        <p className="text-text-secondary text-sm mt-1">Discover the fastest-growing startups in Cameroon's economic capital.</p>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-primary-green font-bold">$15k - $18k</span>
                            <button className="bg-primary-green/10 text-primary-green px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-primary-green hover:text-white transition-all">
                                View Report
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Categories List */}
            <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 shadow-md">
                <h3 className="text-text-primary font-bold text-lg mb-4 flex items-center gap-2">
                    Jobs By Category
                </h3>
                <ul className="flex flex-col gap-3">
                    {[
                        { name: 'Accounting', count: 12 },
                        { name: 'Developer', count: 48 },
                        { name: 'Education', count: 7 },
                        { name: 'Government', count: 3 },
                        { name: 'Medical & News', count: 15 }
                    ].map((cat) => (
                        <li key={cat.name} className="flex items-center justify-between group cursor-pointer">
                            <span className="text-text-secondary group-hover:text-primary-blue transition-colors flex items-center gap-2">
                                <ChevronRight size={14} className="text-text-muted" /> {cat.name}
                            </span>
                            <span className="text-[10px] font-bold bg-slate-50 text-text-muted px-2 py-0.5 rounded border border-slate-100 group-hover:bg-primary-blue group-hover:text-white transition-colors">
                                {cat.count}
                            </span>
                        </li>
                    ))}
                </ul>
                <button className="mt-6 w-full text-secondary-blue font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1 hover:gap-2 transition-all">
                    View All Categories <ChevronRight size={16} />
                </button>
            </div>

            {/* Career Advice Section */}
            <div className="bg-card-bg p-6 rounded-2xl border border-slate-200 shadow-md">
                <h3 className="text-text-primary font-bold text-lg mb-4 flex items-center gap-2">
                    Career Advice
                </h3>
                <div className="flex flex-col gap-4">
                    <div className="flex gap-4 group cursor-pointer">
                        <div className="w-16 h-16 bg-slate-100 rounded-xl overflow-hidden shrink-0 border border-slate-50">
                            <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=200" alt="post" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-text-primary text-sm leading-snug group-hover:text-primary-blue transition-colors line-clamp-2">How to build a world-class IT resume in 2024</h4>
                            <p className="text-text-muted text-[10px] mt-1 flex items-center gap-1 uppercase tracking-tighter">By JobsNde Editorial Team</p>
                        </div>
                    </div>
                    <div className="flex gap-4 group cursor-pointer">
                        <div className="w-16 h-16 bg-slate-100 rounded-xl overflow-hidden shrink-0 border border-slate-50">
                            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=200" alt="post" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-text-primary text-sm leading-snug group-hover:text-primary-blue transition-colors line-clamp-2">Networking in Douala: Top tech events to attend</h4>
                            <p className="text-text-muted text-[10px] mt-1 flex items-center gap-1 uppercase tracking-tighter">By JobsNde Editorial Team</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
