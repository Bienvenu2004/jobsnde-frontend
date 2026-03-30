import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import { jobService } from '../../services/jobService';

interface JobFormProps {
    job?: any;
    onClose: () => void;
    onSuccess: () => void;
}

const JobForm: React.FC<JobFormProps> = ({ job, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        title: job?.title || '',
        description: job?.description || '',
        benefits: job?.benefits || '',
        salary: job?.salary || '',
        salaryCurrency: job?.salaryCurrency || 'XAF',
        type: job?.type || 'FULL_TIME',
        site: job?.site || 'ON_SITE',
        location: {
            city: job?.location?.city || '',
            state: job?.location?.state || '',
            country: job?.location?.country || 'Cameroon'
        }
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            // Backend expects Multipart or JSON? Controller says @RequestBody but also consumes Multipart
            // Let's try JSON first as it's cleaner if no files are involved yet
            // Wait, JobPostActivityController.java uses @RequestBody and consumes Multipart/form-data. 
            // In Spring, @RequestBody with Multipart usually doesn't work well unless it's @RequestPart.
            // But let's follow the user's "multipart/form-data" requirement.
            
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('benefits', formData.benefits);
            data.append('salary', formData.salary.toString());
            data.append('salaryCurrency', formData.salaryCurrency);
            data.append('type', formData.type);
            data.append('site', formData.site);
            data.append('location.city', formData.location.city);
            data.append('location.state', formData.location.state);
            data.append('location.country', formData.location.country);

            let res;
            if (job?.id) {
                res = await jobService.updateJob(job.id, data);
            } else {
                res = await jobService.createJob(data);
            }

            if (res.success) {
                onSuccess();
            } else {
                setError(res.message || 'An error occurred.');
            }
        } catch (err: any) {
            console.error('Job submission error:', err);
            setError(err.response?.data?.message || 'Failed to save job post.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">{job ? 'Edit Job Post' : 'Post a New Job'}</h2>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[70vh]">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-center text-red-700 text-sm">
                            <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Job Title</label>
                            <input 
                                required
                                type="text"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.title}
                                onChange={(e) => setFormData({...formData, title: e.target.value})}
                                placeholder="e.g. Senior Frontend Developer"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Job Type</label>
                            <select 
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.type}
                                onChange={(e) => setFormData({...formData, type: e.target.value})}
                            >
                                <option value="FULL_TIME">Full Time</option>
                                <option value="PART_TIME">Part Time</option>
                                <option value="CONTRACT">Contract</option>
                                <option value="INTERNSHIP">Internship</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Work Site</label>
                            <select 
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.site}
                                onChange={(e) => setFormData({...formData, site: e.target.value})}
                            >
                                <option value="ON_SITE">On-site</option>
                                <option value="REMOTE">Remote</option>
                                <option value="HYBRID">Hybrid</option>
                            </select>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                            <textarea 
                                required
                                rows={4}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                placeholder="Describe the role, responsibilities, and requirements..."
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Salary (XAF)</label>
                            <input 
                                type="number"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.salary}
                                onChange={(e) => setFormData({...formData, salary: e.target.value})}
                                placeholder="Monthly salary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                            <input 
                                type="text"
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                value={formData.location.city}
                                onChange={(e) => setFormData({...formData, location: {...formData.location, city: e.target.value}})}
                                placeholder="Douala, Yaoundé, etc."
                            />
                        </div>
                    </div>
                </form>

                <div className="flex items-center justify-end p-6 border-t border-gray-100 bg-gray-50 gap-4">
                    <button 
                        onClick={onClose}
                        className="px-6 py-2 text-sm font-bold text-gray-600 hover:text-gray-800"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center font-bold disabled:opacity-50"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        ) : (
                            <Save className="w-5 h-5 mr-2" />
                        )}
                        {job ? 'Update Post' : 'Post Job'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JobForm;
