import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { jobService } from '../../services/jobService';
import { FileText, User, Mail, Calendar, CheckCircle, XCircle, Clock, ExternalLink, MoreVertical } from 'lucide-react';

const Applicants: React.FC = () => {
    const [applications, setApplications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            const res = await jobService.getApplications(); // As recruiter, it should return applicants for their jobs
            if (res.success) {
                setApplications(res.data.content || []);
            }
        } catch (err) {
            console.error('Error fetching applicants:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    const handleUpdateStatus = async (appId: string, status: string) => {
        try {
            // Placeholder for status update API
            alert(`Status updated to ${status}`);
            setApplications(applications.map(app => 
                app.id === appId ? { ...app, status } : app
            ));
        } catch (err) {
            alert('Failed to update status.');
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'ACCEPTED': return 'text-green-700 bg-green-50';
            case 'REJECTED': return 'text-red-700 bg-red-50';
            case 'INTERVIEW': return 'text-purple-700 bg-purple-50';
            default: return 'text-blue-700 bg-blue-50';
        }
    };

    return (
        <DashboardLayout>
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Applicants Management</h1>
                <p className="text-gray-500">Review and manage candidates who applied for your jobs.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 italic">
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Candidate</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Applied For</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Date</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                                <th className="px-6 py-4 text-sm font-semibold text-gray-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                [1, 2, 3, 4].map(i => (
                                    <tr key={i} className="animate-pulse">
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-32 mb-2"></div><div className="h-3 bg-gray-50 rounded w-24"></div></td>
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-40"></div></td>
                                        <td className="px-6 py-4"><div className="h-4 bg-gray-100 rounded w-20"></div></td>
                                        <td className="px-6 py-4"><div className="h-6 bg-gray-100 rounded-full w-16"></div></td>
                                        <td className="px-6 py-4"></td>
                                    </tr>
                                ))
                            ) : applications.length > 0 ? (
                                applications.map((app) => (
                                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mr-3 font-bold">
                                                    {app.jobSeeker?.firstName?.[0]}{app.jobSeeker?.lastName?.[0]}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-900">{app.jobSeeker?.firstName} {app.jobSeeker?.lastName}</p>
                                                    <p className="text-xs text-gray-500">{app.jobSeeker?.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-sm font-medium text-gray-900">{app.jobPost?.title}</p>
                                        </td>
                                        <td className="px-6 py-5 text-sm text-gray-500">
                                            {new Date(app.creationDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${getStatusStyle(app.status)}`}>
                                                {app.status || 'PENDING'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <a 
                                                    href={app.resumeUrl} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="View CV"
                                                >
                                                    <FileText className="w-4 h-4" />
                                                </a>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'INTERVIEW')}
                                                    className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                                                    title="Schedule Interview"
                                                >
                                                    <Clock className="w-4 h-4" />
                                                </button>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'ACCEPTED')}
                                                    className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                    title="Accept"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                                <button 
                                                    onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Reject"
                                                >
                                                    <XCircle className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-20 text-center text-gray-500">
                                        <User className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                                        <p>No applications received yet.</p>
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

export default Applicants;
