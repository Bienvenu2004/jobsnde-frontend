import React, { useState } from 'react';
import { X, Upload, Send, AlertCircle, FileText } from 'lucide-react';
import { jobService } from '../../services/jobService';

interface ApplyModalProps {
    job: any;
    onClose: () => void;
    onSuccess: () => void;
}

const ApplyModal: React.FC<ApplyModalProps> = ({ job, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        coverLetter: '',
        cvFile: null as File | null
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, cvFile: e.target.files[0] });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.cvFile) {
            setError('Please upload your CV.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const data = new FormData();
            data.append('cv', formData.cvFile);
            data.append('coverLetter', formData.coverLetter);

            const res = await jobService.applyToJob(job.id, data);
            if (res.success) {
                onSuccess();
            } else {
                setError(res.message || 'Failed to submit application.');
            }
        } catch (err: any) {
            console.error('Application error:', err);
            setError(err.response?.data?.message || 'Failed to apply. You might have already applied for this job.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">Apply for Position</h2>
                        <p className="text-sm text-gray-500">{job.title} at {job.company?.companyName}</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-100 rounded-lg flex items-center text-red-700 text-sm">
                            <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Upload Resume/CV (PDF)</label>
                        <div className={`relative border-2 border-dashed rounded-xl p-8 transition-colors ${
                            formData.cvFile ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-400'
                        }`}>
                            <input 
                                type="file" 
                                accept=".pdf"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                onChange={handleFileChange}
                            />
                            <div className="text-center">
                                {formData.cvFile ? (
                                    <>
                                        <FileText className="w-10 h-10 text-blue-600 mx-auto mb-2" />
                                        <p className="text-sm font-bold text-blue-700">{formData.cvFile.name}</p>
                                        <p className="text-xs text-blue-500 mt-1">Click to change file</p>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                                        <p className="text-sm font-medium text-gray-700">Drop your CV here or click to upload</p>
                                        <p className="text-xs text-gray-500 mt-1">Maximum file size: 5MB (PDF only)</p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Cover Letter (Optional)</label>
                        <textarea 
                            rows={5}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            placeholder="Tell the recruiter why you're a good fit for this role..."
                            value={formData.coverLetter}
                            onChange={(e) => setFormData({...formData, coverLetter: e.target.value})}
                        />
                    </div>

                    <div className="flex items-center gap-4 pt-4">
                        <button 
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 text-sm font-bold text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            disabled={loading || !formData.cvFile}
                            className="flex-[2] bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 flex items-center justify-center font-bold disabled:opacity-50 active:scale-95"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            ) : (
                                <Send className="w-4 h-4 mr-2" />
                            )}
                            Submit Application
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ApplyModal;
