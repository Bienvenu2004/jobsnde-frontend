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
    User, Mail, MapPin, Briefcase, Globe, Edit2, Camera,
    Plus, Trash2, FileText, CheckCircle2, ShieldCheck,
    Loader2, Save, X
} from 'lucide-react';

// ── Reusable field components ─────────────────────────────────────────────────

const FieldLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <label className="block text-[11px] font-medium text-text-muted uppercase
                       tracking-wider mb-1.5">
        {children}
    </label>
);

const FieldInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
    <input
        {...props}
        className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200
                    rounded-xl text-text-primary font-medium
                    focus:outline-none focus:border-primary-blue focus:ring-4
                    focus:ring-blue-100 focus:bg-white transition-all
                    disabled:opacity-60 disabled:cursor-default
                    ${props.className ?? ''}`}
    />
);

const FieldSelect: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = (props) => (
    <select
        {...props}
        className={`w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200
                    rounded-xl text-text-primary font-medium
                    focus:outline-none focus:border-primary-blue focus:ring-4
                    focus:ring-blue-100 focus:bg-white transition-all
                    disabled:opacity-60 disabled:cursor-default
                    ${props.className ?? ''}`}
    />
);

const SectionTitle: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({ icon, children }) => (
    <div className="flex items-center gap-2 mb-5">
        <span className="text-primary-blue">{icon}</span>
        <h2
            className="text-[15px] font-semibold text-text-primary"
            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
        >
            {children}
        </h2>
    </div>
);

// ── Main component ────────────────────────────────────────────────────────────

const Profile = () => {
    const { user, refreshProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [seekerData, setSeekerData] = useState<JobSeekerProfileResponseDto | null>(null);
    const [recruiterData, setRecruiterData] = useState<RecruiterProfileResponseDto | null>(null);
    const [photoFile, setPhotoFile] = useState<File | null>(null);
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    // ── Logic unchanged ───────────────────────────────────────────────────────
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
            } catch {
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
                await profileService.saveRecruiterProfile({ ...recruiterData, profilePhoto: photoFile });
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
                    resumeFile,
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
    // ─────────────────────────────────────────────────────────────────────────

    const profilePhotoUrl = photoFile
        ? URL.createObjectURL(photoFile)
        : seekerData?.profilePhoto?.url ?? recruiterData?.profilePhoto?.url;

    const displayName = user?.firstName
        ? `${user.firstName} ${user.lastName ?? ''}`.trim()
        : 'Complete Your Profile';

    const initials = user?.firstName?.[0]?.toUpperCase() ?? 'U';

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-bg-light">
                <Loader2 className="w-8 h-8 text-primary-blue animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-bg-light py-10 px-4">
            <div className="max-w-4xl mx-auto space-y-6">

                {/* ════════════════════════════════════════════════════════════
                    PROFILE HEADER CARD
                ════════════════════════════════════════════════════════════ */}
                <div className="bg-card-bg rounded-2xl border border-slate-200 shadow-lg overflow-hidden">

                    {/* ── Thin blue top accent ─────────────────────────────── */}
                    <div className="h-1 w-full bg-primary-blue" />

                    <div className="px-6 py-6 sm:px-8">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                            {/* ── Avatar ───────────────────────────────────── */}
                            <div className="relative group flex-shrink-0">
                                <div className="w-20 h-20 rounded-2xl bg-blue-100 border-2
                                                border-white shadow-md overflow-hidden
                                                flex items-center justify-center
                                                text-2xl font-bold text-primary-blue">
                                    {profilePhotoUrl ? (
                                        <img
                                            src={profilePhotoUrl}
                                            alt="Profile"
                                            className="w-full h-full object-cover"
                                        />
                                    ) : initials}
                                </div>
                                {isEditing && (
                                    <label className="absolute inset-0 rounded-2xl bg-black/40
                                                       flex items-center justify-center
                                                       cursor-pointer opacity-0
                                                       group-hover:opacity-100 transition-opacity">
                                        <Camera className="text-white" size={18} />
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={(e) => e.target.files && setPhotoFile(e.target.files[0])}
                                        />
                                    </label>
                                )}
                            </div>

                            {/* ── Name + meta ──────────────────────────────── */}
                            <div className="flex-1 min-w-0">
                                <h1
                                    className="text-xl font-bold text-text-primary tracking-tight truncate"
                                    style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                >
                                    {displayName}
                                </h1>
                                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                                    <span className="inline-flex items-center gap-1 text-[11px]
                                                     font-medium text-primary-blue bg-blue-50
                                                     border border-blue-100 px-2.5 py-1 rounded-full">
                                        {user?.role === UserRole.RECRUITER ? 'Recruiter' : 'Job Seeker'}
                                    </span>
                                    <span className="flex items-center gap-1 text-[12px] text-text-secondary">
                                        <Mail size={11} /> {user?.email}
                                    </span>
                                </div>
                            </div>

                            {/* ── Edit / Save / Cancel buttons ─────────────── */}
                            <div className="flex items-center gap-2 flex-shrink-0">
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium
                                                   border border-slate-200 rounded-xl text-text-primary
                                                   hover:bg-slate-50 transition-all"
                                    >
                                        <Edit2 size={14} /> Edit profile
                                    </button>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm
                                                       font-medium border border-slate-200 rounded-xl
                                                       text-text-secondary hover:bg-slate-50 transition-all"
                                        >
                                            <X size={14} /> Cancel
                                        </button>
                                        <button
                                            onClick={handleSave}
                                            disabled={saving}
                                            className="flex items-center gap-1.5 px-4 py-2 text-sm
                                                       font-semibold bg-primary-blue hover:bg-secondary-blue
                                                       text-white rounded-xl transition-all
                                                       disabled:opacity-60 disabled:cursor-not-allowed"
                                            style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                        >
                                            {saving
                                                ? <><Loader2 size={14} className="animate-spin" /> Saving...</>
                                                : <><Save size={14} /> Save changes</>
                                            }
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* ── Status messages ──────────────────────────────── */}
                        {error && (
                            <div className="mt-4 flex items-center gap-2 bg-red-50 border
                                            border-red-100 text-red-600 text-sm px-4 py-3 rounded-xl">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                                {error}
                            </div>
                        )}
                        {success && (
                            <div className="mt-4 flex items-center gap-2 bg-green-50 border
                                            border-green-100 text-green-600 text-sm px-4 py-3 rounded-xl">
                                <CheckCircle2 size={14} className="flex-shrink-0" />
                                {success}
                            </div>
                        )}
                    </div>
                </div>

                {/* ════════════════════════════════════════════════════════════
                    FORM CARD
                ════════════════════════════════════════════════════════════ */}
                <form onSubmit={handleSave}>
                    <div className="bg-card-bg rounded-2xl border border-slate-200 shadow-sm">

                        {/* ── JOB SEEKER fields ────────────────────────────── */}
                        {user?.role === UserRole.JOB_SEEKER && seekerData && (
                            <div className="divide-y divide-slate-100">

                                {/* Personal info */}
                                <div className="px-6 py-6 sm:px-8">
                                    <SectionTitle icon={<User size={16} />}>
                                        Personal information
                                    </SectionTitle>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <FieldLabel>First name</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={seekerData.firstName}
                                                onChange={(e) => setSeekerData({ ...seekerData, firstName: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <FieldLabel>Last name</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={seekerData.lastName}
                                                onChange={(e) => setSeekerData({ ...seekerData, lastName: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <FieldLabel>City</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={seekerData.city}
                                                onChange={(e) => setSeekerData({ ...seekerData, city: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <FieldLabel>State</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={seekerData.state}
                                                onChange={(e) => setSeekerData({ ...seekerData, state: e.target.value })}
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <FieldLabel>Country</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={seekerData.country}
                                                onChange={(e) => setSeekerData({ ...seekerData, country: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Professional details */}
                                <div className="px-6 py-6 sm:px-8">
                                    <SectionTitle icon={<Briefcase size={16} />}>
                                        Professional details
                                    </SectionTitle>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <FieldLabel>Work authorization</FieldLabel>
                                            <FieldSelect
                                                disabled={!isEditing}
                                                value={seekerData.workAuthorization}
                                                onChange={(e) => setSeekerData({ ...seekerData, workAuthorization: e.target.value })}
                                            >
                                                <option>Citizen</option>
                                                <option>Permanent Resident</option>
                                                <option>Work Visa (H1B/L1)</option>
                                                <option>Needs Sponsorship</option>
                                            </FieldSelect>
                                        </div>
                                        <div>
                                            <FieldLabel>Employment type</FieldLabel>
                                            <FieldSelect
                                                disabled={!isEditing}
                                                value={seekerData.employmentType}
                                                onChange={(e) => setSeekerData({ ...seekerData, employmentType: e.target.value })}
                                            >
                                                <option value="FULL_TIME">Full Time</option>
                                                <option value="PART_TIME">Part Time</option>
                                                <option value="CONTRACT">Contract</option>
                                            </FieldSelect>
                                        </div>
                                        <div className="sm:col-span-2">
                                            <FieldLabel>Resume (PDF)</FieldLabel>
                                            {isEditing ? (
                                                <label className="flex items-center gap-3 px-4 py-3
                                                                   bg-slate-50 border border-dashed
                                                                   border-slate-300 rounded-xl cursor-pointer
                                                                   hover:bg-slate-100 transition-all">
                                                    <FileText size={16} className="text-text-muted flex-shrink-0" />
                                                    <span className="text-sm text-text-secondary truncate">
                                                        {resumeFile ? resumeFile.name : 'Click to upload new resume'}
                                                    </span>
                                                    <input
                                                        type="file"
                                                        className="hidden"
                                                        accept=".pdf"
                                                        onChange={(e) => e.target.files && setResumeFile(e.target.files[0])}
                                                    />
                                                </label>
                                            ) : (
                                                <div className="flex items-center justify-between
                                                                px-4 py-3 bg-slate-50 border border-slate-200
                                                                rounded-xl">
                                                    <span className="flex items-center gap-2 text-sm text-text-secondary">
                                                        <FileText size={15} className="text-primary-blue" />
                                                        {seekerData.resume?.name ?? 'No resume uploaded'}
                                                    </span>
                                                    {seekerData.resume?.url && (
                                                        <a
                                                            href={seekerData.resume.url}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-[12px] font-medium text-primary-blue hover:underline"
                                                        >
                                                            Download
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Skills */}
                                <div className="px-6 py-6 sm:px-8">
                                    <div className="flex items-center justify-between mb-5">
                                        <div className="flex items-center gap-2">
                                            <span className="text-primary-blue">
                                                <CheckCircle2 size={16} />
                                            </span>
                                            <h2
                                                className="text-[15px] font-semibold text-text-primary"
                                                style={{ fontFamily: 'var(--font-display, Sora, sans-serif)' }}
                                            >
                                                Skills & experience
                                            </h2>
                                        </div>
                                        {isEditing && (
                                            <button
                                                type="button"
                                                onClick={addSkill}
                                                className="flex items-center gap-1 text-[12px] font-medium
                                                           text-primary-blue hover:underline"
                                            >
                                                <Plus size={13} /> Add skill
                                            </button>
                                        )}
                                    </div>

                                    {seekerData.skills.length === 0 ? (
                                        <p className="text-sm text-text-muted text-center py-6">
                                            No skills added yet. Click "Add skill" to get started.
                                        </p>
                                    ) : (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {seekerData.skills.map((skill, index) => (
                                                <div
                                                    key={index}
                                                    className="relative p-4 bg-slate-50 border border-slate-200
                                                               rounded-xl group"
                                                >
                                                    {isEditing && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeSkill(index)}
                                                            className="absolute -top-2 -right-2 w-5 h-5
                                                                       bg-red-100 text-red-500 rounded-full
                                                                       flex items-center justify-center
                                                                       hover:bg-red-500 hover:text-white
                                                                       transition-all opacity-0
                                                                       group-hover:opacity-100"
                                                        >
                                                            <X size={10} />
                                                        </button>
                                                    )}
                                                    <div className="space-y-2">
                                                        <input
                                                            disabled={!isEditing}
                                                            placeholder="Skill name (e.g. Java)"
                                                            className="w-full bg-white border border-slate-200
                                                                       rounded-lg px-3 py-2 text-sm font-medium
                                                                       text-text-primary focus:outline-none
                                                                       focus:border-primary-blue transition-all
                                                                       disabled:bg-transparent disabled:border-transparent
                                                                       disabled:px-0 disabled:font-semibold"
                                                            value={skill.name}
                                                            onChange={(e) => updateSkill(index, 'name', e.target.value)}
                                                        />
                                                        <div className="flex gap-2">
                                                            <select
                                                                disabled={!isEditing}
                                                                className="flex-1 bg-white border border-slate-200
                                                                           rounded-lg px-2 py-1.5 text-[12px]
                                                                           text-text-secondary focus:outline-none
                                                                           focus:border-primary-blue transition-all
                                                                           disabled:bg-transparent
                                                                           disabled:border-transparent"
                                                                value={skill.experienceLevel}
                                                                onChange={(e) => updateSkill(index, 'experienceLevel', e.target.value)}
                                                            >
                                                                <option>Beginner</option>
                                                                <option>Intermediate</option>
                                                                <option>Expert</option>
                                                            </select>
                                                            <div className="flex items-center gap-1 bg-white
                                                                            border border-slate-200 rounded-lg
                                                                            px-2 py-1.5">
                                                                <input
                                                                    disabled={!isEditing}
                                                                    type="number"
                                                                    className="w-8 bg-transparent border-none p-0
                                                                               text-[12px] font-medium text-primary-blue
                                                                               focus:outline-none"
                                                                    value={skill.yearsOfExperience}
                                                                    onChange={(e) => updateSkill(index, 'yearsOfExperience', e.target.value)}
                                                                />
                                                                <span className="text-[11px] text-text-muted">yrs</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ── RECRUITER fields ─────────────────────────────── */}
                        {user?.role === UserRole.RECRUITER && recruiterData && (
                            <div className="divide-y divide-slate-100">

                                {/* Personal info */}
                                <div className="px-6 py-6 sm:px-8">
                                    <SectionTitle icon={<User size={16} />}>
                                        Personal information
                                    </SectionTitle>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <FieldLabel>First name</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={recruiterData.firstName}
                                                onChange={(e) => setRecruiterData({ ...recruiterData, firstName: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <FieldLabel>Last name</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={recruiterData.lastName}
                                                onChange={(e) => setRecruiterData({ ...recruiterData, lastName: e.target.value })}
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <FieldLabel>Company name</FieldLabel>
                                            <div className="relative">
                                                <Briefcase
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
                                                    size={15}
                                                />
                                                <FieldInput
                                                    disabled={!isEditing}
                                                    className="pl-10"
                                                    placeholder="Enter your company"
                                                    value={recruiterData.company}
                                                    onChange={(e) => setRecruiterData({ ...recruiterData, company: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="px-6 py-6 sm:px-8">
                                    <SectionTitle icon={<MapPin size={16} />}>
                                        Location details
                                    </SectionTitle>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <FieldLabel>City</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={recruiterData.city}
                                                onChange={(e) => setRecruiterData({ ...recruiterData, city: e.target.value })}
                                            />
                                        </div>
                                        <div>
                                            <FieldLabel>State</FieldLabel>
                                            <FieldInput
                                                disabled={!isEditing}
                                                value={recruiterData.state}
                                                onChange={(e) => setRecruiterData({ ...recruiterData, state: e.target.value })}
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <FieldLabel>Country</FieldLabel>
                                            <div className="relative">
                                                <Globe
                                                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted"
                                                    size={15}
                                                />
                                                <FieldInput
                                                    disabled={!isEditing}
                                                    className="pl-10"
                                                    value={recruiterData.country}
                                                    onChange={(e) => setRecruiterData({ ...recruiterData, country: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </form>

                {/* ════════════════════════════════════════════════════════════
                    ACCOUNT INFO CARD
                ════════════════════════════════════════════════════════════ */}
                <div className="bg-card-bg rounded-2xl border border-slate-200 shadow-sm px-6 py-6 sm:px-8">
                    <SectionTitle icon={<ShieldCheck size={16} />}>
                        Account details
                    </SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                            <p className="text-[11px] font-medium text-text-muted uppercase
                                          tracking-wider mb-1">
                                Email address
                            </p>
                            <p className="text-sm font-medium text-text-primary">{user?.email}</p>
                        </div>
                        <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                            <p className="text-[11px] font-medium text-text-muted uppercase
                                          tracking-wider mb-1">
                                Account status
                            </p>
                            <p className="text-sm font-medium text-green-600 flex items-center gap-1.5">
                                <ShieldCheck size={13} /> Verified
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;