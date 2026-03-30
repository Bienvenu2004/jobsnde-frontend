import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import StatCard from '../../components/dashboard/StatCard';
import { SkeletonCard, SkeletonJobItem } from '../../components/common/SkeletonLoader';
import { Briefcase, FileText, Bookmark, CheckCircle, AlertCircle } from 'lucide-react';
import { analyticsService, DashboardStats } from '../../services/analyticsService';
import { jobService } from '../../services/jobService';

const JobSeekerDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [applications, setApplications] = useState<any[]>([]);
    const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [statsRes, appsRes, jobsRes] = await Promise.all([
                    analyticsService.getDashboardStats(),
                    jobService.getApplications({ size: 5 }),
                    jobService.getJobs({ size: 5 })
                ]);

                if (statsRes.success) setStats(statsRes.data);
                if (appsRes.success) setApplications(appsRes.data.content || []);
                if (jobsRes.success) setRecommendedJobs(jobsRes.data.content || []);
                
            } catch (err: any) {
                console.error('Failed to fetch dashboard data:', err);
                setError('Failed to load dashboard data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (error) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center h-64 bg-red-50 border border-red-100 rounded-xl p-8 text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                    <h3 className="text-lg font-semibold text-red-700">{error}</h3>
                    <button 
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
                <p className="text-gray-500">Here's what's happening with your job search today.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
                {loading ? (
                    <>
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                        <SkeletonCard />
                    </>
                ) : (
                    <>
                        <StatCard 
                            title="Applications" 
                            value={stats?.totalApplications || 0} 
                            icon={FileText} 
                            color="blue" 
                        />
                        <StatCard 
                            title="Saved Jobs" 
                            value={0} // TODO: Add saved jobs count to analytics or fetch separately
                            icon={Bookmark} 
                            color="purple" 
                        />
                        <StatCard 
                            title="Active Jobs" 
                            value={stats?.totalJobs || 0} 
                            icon={Briefcase} 
                            color="green" 
                        />
                        <StatCard 
                            title="Total Views" 
                            value={stats?.totalViews || 0} 
                            icon={CheckCircle} 
                            color="orange" 
                        />
                    </>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applications */}
                <div className="lg:col-span-2 p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">Recent Applications</h3>
                        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
                    </div>
                    
                    <div className="space-y-4">
                        {loading ? (
                            <>
                                <SkeletonJobItem />
                                <SkeletonJobItem />
                                <SkeletonJobItem />
                            </>
                        ) : applications.length > 0 ? (
                            applications.map((app) => (
                                <div key={app.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mr-4">
                                            <Briefcase className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{app.jobPost?.title || 'Job Position'}</p>
                                            <p className="text-sm text-gray-500">{app.jobPost?.company?.companyName || 'Unknown Company'}</p>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                                        app.status === 'ACCEPTED' ? 'text-green-600 bg-green-50' : 
                                        app.status === 'REJECTED' ? 'text-red-600 bg-red-50' : 
                                        'text-blue-600 bg-blue-50'
                                    }`}>
                                        {app.status || 'PENDING'}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500">No applications yet. Start applying!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recommended Jobs */}
                <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-900 mb-6">Recommended for You</h3>
                    <div className="space-y-4">
                        {loading ? (
                            <>
                                <SkeletonJobItem />
                                <SkeletonJobItem />
                                <SkeletonJobItem />
                            </>
                        ) : recommendedJobs.length > 0 ? (
                            recommendedJobs.map((job) => (
                                <div key={job.id} className="flex flex-col p-4 border border-gray-100 rounded-lg hover:border-blue-200 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <p className="font-semibold text-gray-900 line-clamp-1">{job.title}</p>
                                            <p className="text-xs text-gray-500">{job.company?.companyName}</p>
                                        </div>
                                        <span className="text-xs font-bold text-blue-600">
                                            {job.salary ? `${job.salary} ${job.salaryCurrency}` : 'Negotiable'}
                                        </span>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-xs text-gray-400 capitalize">{job.type?.toLowerCase().replace('_', ' ')}</span>
                                        <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View Details</button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                                <p className="text-gray-500">No jobs found matching your profile.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default JobSeekerDashboard;
