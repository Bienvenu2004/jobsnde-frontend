import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { jobService } from '../../services/jobService';
import { SkeletonJobItem } from '../../components/common/SkeletonLoader';
import { Search, MapPin, Filter, Briefcase, Bookmark, ChevronRight, AlertCircle } from 'lucide-react';
import ApplyModal from '../../components/dashboard/ApplyModal';

const BrowseJobs: React.FC = () => {
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        title: '',
        location: '',
        type: ''
    });
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const res = await jobService.getJobs({
                ...filters,
                size: 20
            });
            if (res.success) {
                setJobs(res.data.content || []);
            }
        } catch (err) {
            console.error('Error fetching jobs:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchJobs();
        }, 500); // Debounce search
        return () => clearTimeout(timer);
    }, [filters]);

    const handleApplyClick = (job: any) => {
        setSelectedJob(job);
        setIsApplyModalOpen(true);
    };

    const handleApplySuccess = () => {
        setIsApplyModalOpen(false);
        setSelectedJob(null);
        alert('Application submitted successfully!');
    };

    const handleSaveJob = async (id: string) => {
        try {
            const res = await jobService.saveJob(id);
            if (res.success) {
                alert('Job saved successfully!');
            }
        } catch (err) {
            alert('Failed to save job.');
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Explore Opportunities</h1>
                <p className="text-gray-500">Find your next career move from hundreds of listings.</p>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Job title or keywords"
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={filters.title}
                        onChange={(e) => setFilters({...filters, title: e.target.value})}
                    />
                </div>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Location"
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={filters.location}
                        onChange={(e) => setFilters({...filters, location: e.target.value})}
                    />
                </div>
                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select 
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                        value={filters.type}
                        onChange={(e) => setFilters({...filters, type: e.target.value})}
                    >
                        <option value="">All Types</option>
                        <option value="FULL_TIME">Full Time</option>
                        <option value="PART_TIME">Part Time</option>
                        <option value="CONTRACT">Contract</option>
                        <option value="INTERNSHIP">Internship</option>
                    </select>
                </div>
                <button 
                    onClick={fetchJobs}
                    className="bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                    Search Jobs
                </button>
            </div>

            {/* Job Listings */}
            <div className="space-y-4">
                {loading ? (
                    <>
                        <SkeletonJobItem />
                        <SkeletonJobItem />
                        <SkeletonJobItem />
                        <SkeletonJobItem />
                    </>
                ) : jobs.length > 0 ? (
                    jobs.map((job) => (
                        <div key={job.id} className="group p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                                        {job.company?.logoUrl ? (
                                            <img src={job.company.logoUrl} alt="Logo" className="w-full h-full rounded-lg object-cover" />
                                        ) : (
                                            <Briefcase className="w-6 h-6" />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-1 text-sm text-gray-500">
                                            <span className="font-medium text-gray-700">{job.company?.companyName}</span>
                                            <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {job.location?.city}, {job.location?.country}</span>
                                            <span className="flex items-center uppercase text-xs font-bold border rounded px-2 py-0.5">{job.type?.replace('_', ' ')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3 self-end md:self-center">
                                    <button 
                                        onClick={() => handleSaveJob(job.id)}
                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        title="Save Job"
                                    >
                                        <Bookmark className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => handleApplyClick(job)}
                                        className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors font-bold text-sm"
                                    >
                                        Apply Now
                                    </button>
                                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-400 transition-colors hidden md:block" />
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white border border-dashed border-gray-300 rounded-xl">
                        <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No jobs found</h3>
                        <p className="text-gray-500 mt-1">Try adjusting your filters or search terms.</p>
                        <button 
                            onClick={() => setFilters({title: '', location: '', type: ''})}
                            className="mt-4 text-blue-600 font-semibold hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>

            {isApplyModalOpen && selectedJob && (
                <ApplyModal 
                    job={selectedJob} 
                    onClose={() => setIsApplyModalOpen(false)} 
                    onSuccess={handleApplySuccess} 
                />
            )}
        </DashboardLayout>
    );
};

export default BrowseJobs;
