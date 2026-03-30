import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { profileService } from '../services/profileService';
import { UserRole } from '../interfaces/auth';
import { 
    JobSeekerProfileResponseDto, 
    RecruiterProfileResponseDto,
    SkillSaveDto
} from '../interfaces/profile';
import { 
    User, Mail, MapPin, Briefcase, Globe, Save, Edit2, Camera, 
    Plus, Trash2, FileText, CheckCircle2, ShieldCheck, Loader2
} from 'lucide-react';

const Profile = () => {
    const { user, refreshProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Form states
    const [seekerData, setSeekerData] = useState<JobSeekerProfileResponseDto | null>(null);
    const [recruiterData, setRecruiterData] = useState<RecruiterProfileResponseDto | null>(null);
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    useEffect(() => {
        const fetchProfileData = async () => {
            if (!user) return;
            setLoading(true);
            try {
                if (user.role === UserRole.RECRUITER) {
                    const response = await profileService.getCurrentRecruiterProfile();
                    if (response.success) setRecruiterData(response.data);
                } else {
                    const response = await profileService.getCurrentJobSeekerProfile();
                    if (response.success) setSeekerData(response.data);
                }
            } catch (err) {
                setError('Failed to load profile data.');
            } finally {
                setLoading(false);
            }
        };

        fetchProfileData();
    }, [user]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        setSuccess('');

        try {
            if (user?.role === UserRole.RECRUITER && recruiterData) {
                await profileService.saveRecruiterProfile({
                    ...recruiterData,
                    profilePhoto: photoFile
                });
            } else if (user?.role === UserRole.JOB_SEEKER && seekerData) {
                await profileService.saveJobSeekerProfile({
                    firstName: seekerData.firstName,
                    lastName: seekerData.lastName,
                    city: seekerData.city,
                    state: seekerData.state,
                    country: seekerData.country,
                    workAuthorization: seekerData.workAuthorization,
                    employmentType: seekerData.employmentType,
                    profilePhoto: photoFile,
                    resumeFile: resumeFile,
                    skills: seekerData.skills.map(s => ({
                        name: s.name,
                        experienceLevel: s.experienceLevel,
                        yearsOfExperience: s.yearsOfExperience
                    }))
                });
            }
            setSuccess('Profile updated successfully!');
            setIsEditing(false);
            await refreshProfile();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    const addSkill = () => {
        if (seekerData) {
            setSeekerData({
                ...seekerData,
                skills: [...seekerData.skills, { id: '', name: '', experienceLevel: 'Intermediate', yearsOfExperience: '1' }]
            });
        }
    };

    const removeSkill = (index: number) => {
        if (seekerData) {
            const newSkills = [...seekerData.skills];
            newSkills.splice(index, 1);
            setSeekerData({ ...seekerData, skills: newSkills });
        }
    };

    const updateSkill = (index: number, field: keyof SkillSaveDto, value: string) => {
        if (seekerData) {
            const newSkills = [...seekerData.skills];
            newSkills[index] = { ...newSkills[index], [field]: value };
            setSeekerData({ ...seekerData, skills: newSkills });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50">
            <div className="max-w-4xl mx-auto">
                {/* Profile Header */}
                <div className="bg-white rounded-3xl shadow-xl shadow-blue-100/50 border border-blue-50 overflow-hidden mb-8 transition-all hover:shadow-2xl">
                    <div className="h-48 bg-gradient-to-r from-blue-600 to-blue-400 relative">
                        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-3xl bg-white p-1.5 shadow-2xl overflow-hidden ring-4 ring-white/20 transition-transform group-hover:scale-[1.02]">
                                    <div className="w-full h-full rounded-2xl bg-blue-50 flex items-center justify-center text-primary font-black text-4xl overflow-hidden">
                                        {(photoFile || seekerData?.profilePhoto?.url || recruiterData?.profilePhoto?.url) ? (
                                            <img 
                                                src={photoFile ? URL.createObjectURL(photoFile) : (seekerData?.profilePhoto?.url || recruiterData?.profilePhoto?.url)} 
                                                alt="Profile" 
                                                className="w-full h-full object-cover" 
                                            />
                                        ) : (
                                            user?.firstName?.[0] || 'U'
                                        )}
                                    </div>
                                    {isEditing && (
                                        <label className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="text-white" size={24} />
                                            <input 
                                                type="file" 
                                                className="hidden" 
                                                accept="image/*" 
                                                onChange={(e) => e.target.files && setPhotoFile(e.target.files[0])}
                                            />
                                        </label>
                                    )}
                                </div>
                            </div>
                            <div className="mb-4">
                                <h1 className="text-3xl font-black text-white tracking-tighter drop-shadow-md">
                                    {user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'Complete Your Profile'}
                                </h1>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-[10px] font-black uppercase tracking-widest border border-white/30">
                                        {user?.role.replace('_', ' ')}
                                    </span>
                                    <span className="flex items-center gap-1 text-blue-100 text-xs font-bold">
                                        <Mail size={12} /> {user?.email}
                                    </span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute bottom-6 right-8">
                            {!isEditing ? (
                                <button 
                                    onClick={() => setIsEditing(true)}
                                    className="px-6 py-2.5 bg-white text-primary font-black rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-2 group"
                                >
                                    <Edit2 size={18} className="group-hover:rotate-12 transition-transform" /> Edit Profile
                                </button>
                            ) : (
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => setIsEditing(false)}
                                        className="px-6 py-2.5 bg-white/10 backdrop-blur-md text-white font-black rounded-xl border border-white/30 hover:bg-white/20 transition-all active:scale-95"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="px-6 py-2.5 bg-white text-primary font-black rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-2 disabled:bg-white/50"
                                    >
                                        {saving ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />} Save Changes
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="pt-20 px-8 pb-8">
                        {/* Status Messages */}
                        {error && <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl font-bold flex items-center gap-2"><Trash2 size={18} /> {error}</div>}
                        {success && <div className="mb-6 p-4 bg-green-50 border border-green-100 text-green-600 text-sm rounded-2xl font-bold flex items-center gap-2"><CheckCircle2 size={18} /> {success}</div>}

                        <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Role based fields */}
                            {(user?.role === UserRole.JOB_SEEKER && seekerData) && (
                                <>
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                            <User className="text-primary" size={20} /> Personal Information
                                        </h2>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">First Name</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700 disabled:opacity-70"
                                                    value={seekerData.firstName}
                                                    onChange={(e) => setSeekerData({...seekerData, firstName: e.target.value})}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Last Name</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700 disabled:opacity-70"
                                                    value={seekerData.lastName}
                                                    onChange={(e) => setSeekerData({...seekerData, lastName: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">City</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={seekerData.city}
                                                    onChange={(e) => setSeekerData({...seekerData, city: e.target.value})}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">State</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={seekerData.state}
                                                    onChange={(e) => setSeekerData({...seekerData, state: e.target.value})}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Country</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={seekerData.country}
                                                    onChange={(e) => setSeekerData({...seekerData, country: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                            <Briefcase className="text-primary" size={20} /> Professional Details
                                        </h2>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Work Authorization</label>
                                            <select 
                                                disabled={!isEditing}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                value={seekerData.workAuthorization}
                                                onChange={(e) => setSeekerData({...seekerData, workAuthorization: e.target.value})}
                                            >
                                                <option>Citizen</option>
                                                <option>Permanent Resident</option>
                                                <option>Work Visa (H1B/L1)</option>
                                                <option>Needs Sponsorship</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Employment Type</label>
                                            <select 
                                                disabled={!isEditing}
                                                className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                value={seekerData.employmentType}
                                                onChange={(e) => setSeekerData({...seekerData, employmentType: e.target.value})}
                                            >
                                                <option value="FULL_TIME">Full Time</option>
                                                <option value="PART_TIME">Part Time</option>
                                                <option value="CONTRACT">Contract</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Resume (PDF)</label>
                                            {isEditing ? (
                                                <div className="flex items-center gap-4">
                                                    <label className="flex-1 px-4 py-3 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:bg-slate-100 transition-all flex items-center justify-center gap-2 font-bold text-slate-500">
                                                        <FileText size={18} /> {resumeFile ? resumeFile.name : 'Upload New Resume'}
                                                        <input type="file" className="hidden" accept=".pdf" onChange={(e) => e.target.files && setResumeFile(e.target.files[0])} />
                                                    </label>
                                                </div>
                                            ) : (
                                                <div className="p-4 bg-slate-50 rounded-xl flex items-center justify-between">
                                                    <span className="text-slate-600 font-bold flex items-center gap-2">
                                                        <FileText size={18} className="text-primary" /> 
                                                        {seekerData.resume?.name || 'No resume uploaded'}
                                                    </span>
                                                    {seekerData.resume?.url && (
                                                        <a href={seekerData.resume.url} target="_blank" rel="noreferrer" className="text-primary hover:underline text-xs font-black">Download</a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Skills Section */}
                                    <div className="md:col-span-2 space-y-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                                <CheckCircle2 className="text-primary" size={20} /> Skills & Experience
                                            </h2>
                                            {isEditing && (
                                                <button 
                                                    type="button" 
                                                    onClick={addSkill}
                                                    className="text-primary font-black text-xs flex items-center gap-1 hover:underline"
                                                >
                                                    <Plus size={14} /> Add Skill
                                                </button>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {seekerData.skills.map((skill, index) => (
                                                <div key={index} className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative group">
                                                    {isEditing && (
                                                        <button 
                                                            type="button" 
                                                            onClick={() => removeSkill(index)}
                                                            className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all scale-0 group-hover:scale-100"
                                                        >
                                                            <Trash2 size={12} />
                                                        </button>
                                                    )}
                                                    <div className="space-y-3">
                                                        <input 
                                                            disabled={!isEditing}
                                                            placeholder="Skill Name (e.g. Java)"
                                                            className="w-full bg-slate-50 border-none rounded-lg px-3 py-2 text-sm font-bold text-slate-700"
                                                            value={skill.name}
                                                            onChange={(e) => updateSkill(index, 'name', e.target.value)}
                                                        />
                                                        <div className="flex gap-2">
                                                            <select 
                                                                disabled={!isEditing}
                                                                className="flex-1 bg-slate-50 border-none rounded-lg px-2 py-1.5 text-[10px] font-bold text-slate-500"
                                                                value={skill.experienceLevel}
                                                                onChange={(e) => updateSkill(index, 'experienceLevel', e.target.value)}
                                                            >
                                                                <option>Beginner</option>
                                                                <option>Intermediate</option>
                                                                <option>Expert</option>
                                                            </select>
                                                            <div className="flex items-center gap-1 bg-slate-50 rounded-lg px-2 py-1.5">
                                                                <input 
                                                                    disabled={!isEditing}
                                                                    type="number" 
                                                                    className="w-10 bg-transparent border-none p-0 text-[10px] font-bold text-primary"
                                                                    value={skill.yearsOfExperience}
                                                                    onChange={(e) => updateSkill(index, 'yearsOfExperience', e.target.value)}
                                                                />
                                                                <span className="text-[10px] font-bold text-slate-400">Yrs</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Recruiter specific fields */}
                            {(user?.role === UserRole.RECRUITER && recruiterData) && (
                                <>
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                            <User className="text-primary" size={20} /> Personal Information
                                        </h2>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">First Name</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={recruiterData.firstName}
                                                    onChange={(e) => setRecruiterData({...recruiterData, firstName: e.target.value})}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Last Name</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={recruiterData.lastName}
                                                    onChange={(e) => setRecruiterData({...recruiterData, lastName: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Company Name</label>
                                            <div className="relative">
                                                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    placeholder="Enter your company"
                                                    value={recruiterData.company}
                                                    onChange={(e) => setRecruiterData({...recruiterData, company: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                                            <MapPin className="text-primary" size={20} /> Location Details
                                        </h2>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">City</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={recruiterData.city}
                                                    onChange={(e) => setRecruiterData({...recruiterData, city: e.target.value})}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">State</label>
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={recruiterData.state}
                                                    onChange={(e) => setRecruiterData({...recruiterData, state: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1">Country</label>
                                            <div className="relative">
                                                <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                                <input 
                                                    disabled={!isEditing}
                                                    type="text" 
                                                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-50 rounded-xl focus:bg-white focus:border-primary transition-all font-bold text-slate-700"
                                                    value={recruiterData.country}
                                                    onChange={(e) => setRecruiterData({...recruiterData, country: e.target.value})}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </form>
                    </div>
                </div>

                {/* Account Security Card */}
                <div className="bg-white rounded-3xl p-8 shadow-xl shadow-blue-100/50 border border-blue-50">
                    <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2 mb-6">
                        <User className="text-primary" size={20} /> Account Context
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl">
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Email Address</p>
                            <p className="text-sm font-bold text-slate-700">{user?.email}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl">
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1 tracking-widest">Account Status</p>
                            <p className="text-sm font-bold text-green-600 flex items-center gap-1">
                                <ShieldCheck size={14} /> Verified Professional
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
