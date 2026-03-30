import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import StatCard from '../../components/dashboard/StatCard';
import { SkeletonCard } from '../../components/common/SkeletonLoader';
import { Users, Briefcase, FileCheck, Eye, MoreVertical, Trash2, XCircle, Edit, Plus } from 'lucide-react';
import { analyticsService, DashboardStats } from '../../services/analyticsService';
import { jobService } from '../../services/jobService';
import JobForm from '../../components/dashboard/JobForm';

const RecruiterDashboard: React.FC = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [jobs, setJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [selectedJob, setSelectedJob] = useState<any>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [statsRes, jobsRes] = await Promise.all([
                analyticsService.getDashboardStats(),
                jobService.getJobs({ size: 10 })
            ]);

            if (statsRes.success) setStats(statsRes.data);
            if (jobsRes.success) setJobs(jobsRes.data.content || []);
            
        } catch (err: any) {
            console.error('Failed to fetch recruiter dashboard data:', err);
            setError('Failed to load dashboard data.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleOpenForm = (job: any = null) => {
        setSelectedJob(job);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setSelectedJob(null);
    };

    const handleFormSuccess = () => {
        handleCloseForm();
        fetchData();
    };

    const handleCloseJob = async (id: string) => {
        if (window.confirm('Are you sure you want to close this job post?')) {
            try {
                const res = await jobService.closeJob(id);
                if (res.success) {
                    fetchData(); // Refresh data
                }
            } catch (err) {
                alert('Failed to close job.');
            }
        }
    };

    const handleDeleteJob = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this job post? This action cannot be undone.')) {
            try {
                const res = await jobService.deleteJob(id);
                if (res.success) {
                    setJobs(jobs.filter(job => job.id !== id));
                    // Update stats if possible
                }
            } catch (err) {
                alert('Failed to delete job.');
            }
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h1>
                    <p className="text-gray-500">Manage your job posts and track applicants.</p>
                </div>
                <button 
                    onClick={() => handleOpenForm()}
                    className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center font-bold active:scale-95"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Post a Job
                </button>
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
                            title="Active Jobs" 
                            value={stats?.totalJobs || 0} 
                            icon={Briefcase} 
                            color="blue" 
                        />
                        <StatCard 
                            title="Total Applications" 
                            value={stats?.totalApplications || 0} 
                            icon={Users} 
                            color="green" 
                        />
                        <StatCard 
                            title="Interviews" 
                            value={0} 
                            icon={FileCheck} 
                            color="purple" 
                        />
                        <StatCard 
                            title="Total Job Views" 
                            value={stats?.totalViews || 0} 
                            icon={Eye} 
                            color="orange" 
                        />
                    </>
                )}
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900">Your Job Posts</h3>
                    <div className="flex space-x-2">
                        <select className="text-sm border-gray-200 rounded-md focus:ring-blue-500 focus:border-blue-500">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Closed</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 italic">
                                <th className="pb-3 text-sm font-medium text-gray-400">Job Details</th>
                                <th className="pb-3 text-sm font-medium text-gray-400">Location</th>
                                <th className="pb-3 text-sm font-medium text-gray-400">Status</th>
                                <th className="pb-3 text-sm font-medium text-gray-400 px-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                [1, 2, 3].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="py-4"><div className="h-4 bg-gray-100 rounded w-48"></div></td>
                                        <td className="py-4"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
                                        <td className="py-4"><div className="h-6 bg-gray-100 rounded-full w-16"></div></td>
                                        <td className="py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
                                    </tr>
                                ))
                            ) : jobs.length > 0 ? (
                                jobs.map((job) => (
                                    <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="py-4">
                                            <p className="font-semibold text-gray-900">{job.title}</p>
                                            <p className="text-xs text-gray-500">{job.type} • {job.site}</p>
                                        </td>
                                        <td className="py-4 text-sm text-gray-600">
                                            {job.location?.city}, {job.location?.country}
                                        </td>
                                        <td className="py-4">
                                            <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${
                                                job.active ? 'text-green-700 bg-green-50' : 'text-gray-600 bg-gray-100'
                                            }`}>
                                                {job.active ? 'Active' : 'Closed'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center space-x-3">
                                                <button 
                                                    onClick={() => handleOpenForm(job)}
                                                    className="p-1 text-gray-400 hover:text-blue-600" 
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                {job.active && (
                                                    <button 
                                                        onClick={() => handleCloseJob(job.id)}
                                                        className="p-1 text-gray-400 hover:text-orange-600" 
                                                        title="Close"
                                                    >
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                )}
                                                <button 
                                                    onClick={() => handleDeleteJob(job.id)}
                                                    className="p-1 text-gray-400 hover:text-red-600" 
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="py-12 text-center text-gray-500">
                                        <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                        <p>You haven't posted any jobs yet.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isFormOpen && (
                <JobForm 
                    job={selectedJob} 
                    onClose={handleCloseForm} 
                    onSuccess={handleFormSuccess} 
                />
            )}
        </DashboardLayout>
    );
};

export default RecruiterDashboard;
