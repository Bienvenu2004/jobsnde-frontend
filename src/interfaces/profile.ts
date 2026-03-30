import { UserRole } from './auth';

export interface FileDto {
    id: string;
    name: string;
    url: string;
    type: string;
    ownerId: string;
    size: number;
    ownerType: string;
}

export interface SkillDto {
    id: string;
    name: string;
    experienceLevel: string;
    yearsOfExperience: string;
}

export interface SkillSaveDto {
    name: string;
    experienceLevel: string;
    yearsOfExperience: string;
}

export interface JobSeekerProfileResponseDto {
    id: string;
    firstName: string;
    lastName: string;
    city: string;
    state: string;
    country: string;
    workAuthorization: string;
    employmentType: string;
    profilePhoto?: FileDto;
    resume?: FileDto;
    skills: SkillDto[];
}

export interface JobSeekerProfileSaveDto {
    firstName: string;
    lastName: string;
    city: string;
    state: string;
    country: string;
    workAuthorization: string;
    employmentType: string;
    profilePhoto?: File | null;
    resumeFile?: File | null;
    skills: SkillSaveDto[];
}

export interface RecruiterProfileResponseDto {
    firstName: string;
    lastName: string;
    city: string;
    state: string;
    country: string;
    company: string;
    profilePhoto?: FileDto;
}

export interface RecruiterProfileUpsertDto {
    firstName: string;
    lastName: string;
    city: string;
    state: string;
    country: string;
    company: string;
    profilePhoto?: File | null;
}

export interface UserProfile {
    email: string;
    role: UserRole;
    firstName?: string;
    lastName?: string;
    profilePhotoUrl?: string;
}
