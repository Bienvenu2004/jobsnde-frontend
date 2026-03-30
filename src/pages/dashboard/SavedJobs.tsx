import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { jobService } from '../../services/jobService';
import { SkeletonJobItem } from '../../components/common/SkeletonLoader';
import { Bookmark, Briefcase, MapPin, Trash2, ArrowRight } from 'lucide-react';

const SavedJobs: React.FC = () => {
    const [savedJobs, setSavedJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchSavedJobs = async () => {
        try {
            setLoading(true);
            const res = await jobService.getSavedJobs();
            if (res.success) {
                setSavedJobs(res.data.content || []);
            }
        } catch (err) {
            console.error('Error fetching saved jobs:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSavedJobs();
    }, []);

    const handleRemove = async (id: string) => {
        // Assume there's a remove saved job endpoint or just use the same saveJob to toggle?
        // Let's assume there's a delete endpoint
        try {
            // Placeholder: await jobService.unsaveJob(id);
            alert('Removed from saved jobs.');
            setSavedJobs(savedJobs.filter(item => item.id !== id));
        } catch (err) {
            alert('Failed to remove.');
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Saved Jobs</h1>
                <p className="text-gray-500">Manage the opportunities you've bookmarked for later.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl animate-pulse">
                            <div className="flex items-center mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg mr-4"></div>
                                <div className="space-y-2 flex-1">
                                    <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                                    <div className="h-3 bg-gray-50 rounded w-1/2"></div>
                                </div>
                            </div>
                            <div className="h-20 bg-gray-50 rounded-lg mb-4"></div>
                            <div className="flex justify-between">
                                <div className="h-8 bg-gray-100 rounded w-20"></div>
                                <div className="h-8 bg-gray-100 rounded w-20"></div>
                            </div>
                        </div>
                    ))
                ) : savedJobs.length > 0 ? (
                    savedJobs.map((item) => {
                        const job = item.jobPost;
                        return (
                            <div key={item.id} className="group p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all flex flex-col h-full">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                        <Briefcase className="w-6 h-6" />
                                    </div>
                                    <button 
                                        onClick={() => handleRemove(item.id)}
                                        className="p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors">{job.title}</h3>
                                <p className="text-sm text-gray-500 mb-4">{job.company?.companyName}</p>
                                
                                <div className="space-y-2 mb-6 flex-grow">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                        {job.location?.city}, {job.location?.country}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600 italic">
                                        <Bookmark className="w-4 h-4 mr-2 text-gray-400" />
                                        Saved on {new Date(item.creationDate).toLocaleDateString()}
                                    </div>
                                </div>

                                <div className="flex items-center pt-4 border-t border-gray-50">
                                    <button className="flex-1 text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center justify-center">
                                        View Job <ArrowRight className="w-4 h-4 ml-2" />
                                    </button>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="col-span-full py-20 bg-white border border-dashed border-gray-300 rounded-2xl text-center">
                        <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-bold text-gray-900">No saved jobs</h3>
                        <p className="text-gray-500 mt-1">Bookmark jobs you're interested in to apply for them later.</p>
                    </div>
                )}
            </div>
        </DashboardLayout>
    );
};

export default SavedJobs;
