import React, { useEffect, useState } from 'react';
import { ChevronRight, Globe, TrendingUp, Users } from 'lucide-react';
import { jobService } from '../services/jobService';
import { JobPostResponseDto, JobActivityFilterDto } from '../interfaces/job';
import Hero from '../components/Hero';
import CategoryCard from '../components/CategoryCard';
import JobCard from '../components/JobCard';
import CompanyCard from '../components/CompanyCard';
import Sidebar from '../components/Sidebar';

const Home: React.FC = () => {
    const [jobs, setJobs] = useState<JobPostResponseDto[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Initial load
    useEffect(() => {
        loadJobs();
    }, []);

    const loadJobs = async (filters: JobActivityFilterDto = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await jobService.getJobs(filters);
            if (response.success) {
                setJobs(response.data.content);
            } else {
                setError(response.message);
            }
        } catch (err) {
            setError("Failed to connect to the server. Please check if the backend is running.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-bg-light min-h-screen pb-20">
            {/* HERO SECTION */}
            <Hero />

            {/* CATEGORIES SECTION */}
            <section className="max-w-7xl mx-auto py-16 px-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    <CategoryCard icon="Code" title="Developer" jobCount={156} />
                    <CategoryCard icon="Cpu" title="Technology" jobCount={89} />
                    <CategoryCard icon="Calculator" title="Accounting" jobCount={42} />
                    <CategoryCard icon="Stethoscope" title="Medical" jobCount={27} />
                    <CategoryCard icon="Building2" title="Government" jobCount={12} />
                    <CategoryCard icon="Utensils" title="Restaurants" jobCount={34} />
                </div>
            </section>

            {/* MAIN CONTENT AREA */}
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* LEFT COLUMN (Main Content) */}
                <div className="lg:col-span-8 flex flex-col gap-12">
                    
                    {/* TRENDING JOBS */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-text-primary flex items-center gap-2">
                                <span className="w-8 h-8 bg-secondary-blue rounded-lg flex items-center justify-center text-white">
                                    <TrendingUp size={18} />
                                </span>
                                Trending Jobs
                            </h2>
                        </div>
                        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar">
                            <JobCard isSmall companyName="Pay Wait" title="Senior Health and Food" location="Douala" type="Freelance" />
                            <JobCard isSmall companyName="Apus Inc." title="iOS Developer - iOS, Git, API" location="Yaounde" type="Internship" />
                            <JobCard isSmall companyName="Envato Inc." title="Front-End Web Developer" location="Remote" type="Full-time" />
                        </div>
                    </section>

                    {/* TOP HIRING COMPANIES */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-black text-text-primary flex items-center gap-2">
                                <Users size={24} className="text-primary-green" />
                                Top Hiring Companies
                            </h2>
                            <div className="flex gap-2">
                                <button className="p-2 border border-slate-200 rounded-lg hover:bg-white transition-colors text-text-muted"><ChevronRight size={18} className="rotate-180" /></button>
                                <button className="p-2 border border-slate-200 rounded-lg hover:bg-white transition-colors text-text-muted text-primary-blue border-primary-blue/30"><ChevronRight size={18} /></button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <CompanyCard name="Akshay INC." openings={2} location="New York" />
                            <CompanyCard name="Pay Wait" openings={10} location="Douala" />
                            <CompanyCard name="Apus Inc." openings={5} location="Yaounde" />
                            <CompanyCard name="Envato Inc." openings={8} location="Melbourne" />
                        </div>
                    </section>

                    {/* RECENT JOBS LIST */}
                    <section>
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-3xl font-black text-text-primary">Recent Jobs</h2>
                                <p className="text-text-secondary mt-1">Discover your next career move</p>
                            </div>
                            <div className="flex bg-slate-100 p-1 rounded-xl">
                                <button className="px-4 py-2 rounded-lg text-sm font-bold bg-white shadow-sm text-primary-blue">Featured</button>
                                <button className="px-4 py-2 rounded-lg text-sm font-bold text-text-muted hover:text-text-primary transition-colors">Recent</button>
                                <button className="px-4 py-2 rounded-lg text-sm font-bold text-text-muted hover:text-text-primary transition-colors">Part Time</button>
                                <button className="px-4 py-2 rounded-lg text-sm font-bold text-text-muted hover:text-text-primary transition-colors">Full Time</button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4">
                            {loading ? (
                                <div className="flex flex-col items-center py-20 gap-4">
                                    <div className="w-10 h-10 border-4 border-primary-blue border-t-transparent rounded-full animate-spin"></div>
                                    <p className="text-text-muted font-medium tracking-wide">Fetching the latest opportunities...</p>
                                </div>
                            ) : error ? (
                                <div className="bg-red-50 border border-red-100 text-red-600 p-6 rounded-2xl text-center font-bold">
                                    {error}
                                </div>
                            ) : jobs.length > 0 ? (
                                jobs.map((job) => (
                                    <JobCard 
                                        key={job.jobPostId}
                                        companyName={job.jobCompany.name}
                                        title={job.jobTitle}
                                        location={`${job.jobLocation.city}, ${job.jobLocation.country}`}
                                        type="Full-time" // Defaulting since API might not return this exact string
                                        tags={['New', 'Urgent']}
                                        logo={job.jobCompany.logo?.url}
                                    />
                                ))
                            ) : (
                                <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                                    <Globe className="mx-auto text-slate-300 mb-4" size={48} />
                                    <p className="text-text-secondary font-bold text-lg">No jobs matching your criteria were found.</p>
                                    <button 
                                        onClick={() => loadJobs()} 
                                        className="mt-4 text-primary-blue font-black hover:underline uppercase tracking-widest text-sm"
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>
                </div>

                {/* RIGHT COLUMN (Sidebar) */}
                <div className="lg:col-span-4">
                    <Sidebar />
                </div>

            </div>
        </div>
    );
};

export default Home;