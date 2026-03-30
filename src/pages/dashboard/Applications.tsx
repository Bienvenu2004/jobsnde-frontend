import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { jobService } from '../../services/jobService';
import { SkeletonJobItem } from '../../components/common/SkeletonLoader';
import { FileText, Briefcase, MapPin, Calendar, Clock, AlertCircle } from 'lucide-react';

const Applications: React.FC = () => {
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const res = await jobService.getApplications();
            if (res.success) {
                setApplications(res.data.content || []);
            }
        } catch (err) {
            console.error('Error fetching applications:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'ACCEPTED': return 'text-green-700 bg-green-50 border-green-100';
            case 'REJECTED': return 'text-red-700 bg-red-50 border-red-100';
            case 'INTERVIEW': return 'text-purple-700 bg-purple-50 border-purple-100';
            default: return 'text-blue-700 bg-blue-50 border-blue-100';
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">My Applications</h1>
                <p className="text-gray-500">Track the status of all your job applications.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 italic">
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Job Title & Company</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Date Applied</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                [1, 2, 3, 4].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="px-6 py-4 text-sm"><div className="h-4 bg-gray-100 rounded w-48 mb-2"></div><div className="h-3 bg-gray-50 rounded w-32"></div></td>
                                        <td className="px-6 py-4 text-sm"><div className="h-4 bg-gray-100 rounded w-24"></div></td>
                                        <td className="px-6 py-4 text-sm"><div className="h-6 bg-gray-100 rounded-full w-20"></div></td>
                                        <td className="px-6 py-4 text-sm"><div className="h-4 bg-gray-100 rounded w-16"></div></td>
                                    </tr>
                                ))
                            ) : applications.length > 0 ? (
                                applications.map((app) => (
                                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mr-4">
                                                    <Briefcase className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{app.jobPost?.title}</p>
                                                    <p className="text-sm text-gray-500">{app.jobPost?.company?.companyName}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-gray-600">
                                            <div className="flex items-center">
                                                <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                                                {new Date(app.creationDate).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getStatusStyle(app.status)}`}>
                                                {app.status || 'PENDING'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <button className="text-sm font-bold text-blue-600 hover:text-blue-800">
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-20 text-center">
                                        <div className="max-w-xs mx-auto text-center">
                                            <div className="w-16 h-16 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <AlertCircle className="w-8 h-8" />
                                            </div>
                                            <h3 className="text-lg font-bold text-gray-900">No applications found</h3>
                                            <p className="text-gray-500 mt-1">You haven't applied for any jobs yet. Browse our listings to find your next role.</p>
                                            <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-blue-700 transition-all">
                                                Explore Jobs
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Applications;
