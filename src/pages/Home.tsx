import React, { useEffect, useState } from 'react';
import { Search, MapPin, Briefcase, ChevronRight, Users, Globe } from 'lucide-react';
import { jobService } from '../services/jobService';
import { JobPostResponseDto, JobActivityFilterDto } from '../interfaces/job';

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
        <div className="bg-white min-h-screen">
            {/* --- HERO SECTION --- */}
            <section className="bg-slate-50 py-24 px-6 border-b border-slate-100">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
                        Find Your Next <span className="text-primary">Opportunity</span>
                    </h1>
                    <p className="text-slate-500 text-xl mb-12 max-w-2xl mx-auto">
                        Connecting talent with the best employers across Cameroon. Your career journey starts at **JobsNde**.
                    </p>

                    {/* SEARCH BAR CONTAINER */}
                    <div className="flex flex-col lg:flex-row items-stretch bg-white rounded-xl shadow-2xl shadow-blue-100 p-2 gap-2 max-w-5xl mx-auto border border-blue-50">
                        <div className="flex-1 flex items-center px-4 border-b lg:border-b-0 lg:border-r border-slate-100">
                            <Search className="text-primary mr-3" size={20} />
                            <input 
                                type="text" 
                                placeholder="Job Title (e.g. Java Developer)" 
                                className="w-full py-4 outline-none text-slate-700 font-medium" 
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4 border-b lg:border-b-0 lg:border-r border-slate-100">
                            <MapPin className="text-primary mr-3" size={20} />
                            <input 
                                type="text" 
                                placeholder="Location (e.g. Douala)" 
                                className="w-full py-4 outline-none text-slate-700 font-medium" 
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4">
                            <Briefcase className="text-primary mr-3" size={20} />
                            <select className="w-full py-4 bg-transparent outline-none text-slate-500 font-medium appearance-none">
                                <option value="">All Categories</option>
                                <option value="FULL_TIME">Full Time</option>
                                <option value="REMOTE">Remote</option>
                                <option value="CONTRACT">Contract</option>
                            </select>
                        </div>
                        <button className="bg-primary hover:bg-primary-dark text-white px-12 py-4 rounded-lg font-bold transition-all shadow-lg shadow-blue-200 uppercase tracking-wider">
                            Search
                        </button>
                    </div>
                </div>
            </section>

            {/* --- RECENT JOBS SECTION --- */}
            <section className="max-w-5xl mx-auto py-20 px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-800">Recent Job Openings</h2>
                        <p className="text-slate-500 mt-2 font-medium">Browse the latest positions added recently.</p>
                    </div>
                    <button className="text-primary font-bold hover:text-primary-dark flex items-center gap-1 transition-colors">
                        Explore All Jobs <ChevronRight size={20} />
                    </button>
                </div>

                {/* JOB CARDS LIST */}
                <div className="grid gap-4">
                    {loading ? (
                        <div className="flex flex-col items-center py-20 gap-4">
                            <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                            <p className="text-slate-400 font-medium tracking-wide">Fetching the latest opportunities...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 border border-red-100 text-red-600 p-6 rounded-xl text-center">
                            {error}
                        </div>
                    ) : jobs.length > 0 ? (
                        jobs.map((job) => (
                            <div 
                                key={job.jobPostId} 
                                className="group flex flex-col md:flex-row md:items-center justify-between p-6 border border-slate-100 rounded-xl hover:border-primary/30 hover:shadow-xl hover:shadow-blue-50 transition-all bg-white cursor-pointer"
                            >
                                <div className="flex items-center gap-6">
                                    {/* Company Logo Logic */}
                                    <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center overflow-hidden border border-blue-100 group-hover:bg-primary transition-colors">
                                        {job.jobCompany.logo?.url ? (
                                            <img 
                                                src={job.jobCompany.logo.url} 
                                                alt={job.jobCompany.name} 
                                                className="w-full h-full object-cover" 
                                            />
                                        ) : (
                                            <span className="text-primary group-hover:text-white font-bold text-2xl transition-colors">
                                                {job.jobCompany.name.charAt(0)}
                                            </span>
                                        )}
                                    </div>
                                    
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-800 group-hover:text-primary transition-colors">
                                            {job.jobTitle}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm mt-2">
                                            <span className="font-bold text-slate-700">{job.jobCompany.name}</span>
                                            <span className="flex items-center gap-1 text-slate-500">
                                                <MapPin size={16} className="text-primary" /> 
                                                {job.jobLocation.city}, {job.jobLocation.country}
                                            </span>
                                            <span className="flex items-center gap-1 text-slate-500">
                                                <Users size={16} className="text-primary" /> 
                                                {job.totalCandidates} Applicants
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 md:mt-0 flex items-center gap-4">
                                    <button className="w-full md:w-auto px-6 py-2.5 bg-slate-50 text-slate-600 rounded-lg font-bold group-hover:bg-primary group-hover:text-white transition-all text-sm uppercase tracking-wide border border-slate-100 group-hover:border-primary">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-24 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                            <Globe className="mx-auto text-slate-300 mb-4" size={48} />
                            <p className="text-slate-500 font-medium text-lg">No jobs matching your criteria were found.</p>
                            <button 
                                onClick={() => loadJobs()} 
                                className="mt-4 text-primary font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Home;