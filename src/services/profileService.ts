import apiClient from '../api/apiClient';
import { ApiResponse } from '../interfaces/job';
import {
    JobSeekerProfileResponseDto,
    JobSeekerProfileSaveDto,
    RecruiterProfileResponseDto,
    RecruiterProfileUpsertDto
} from '../interfaces/profile';

export const profileService = {
    // Job Seeker Profile
    getCurrentJobSeekerProfile: async () => {
        const response = await apiClient.get<ApiResponse<JobSeekerProfileResponseDto>>('/job-seeker-profile/me');
        return response.data;
    },

    saveJobSeekerProfile: async (profile: JobSeekerProfileSaveDto) => {
        const formData = new FormData();
        formData.append('firstName', profile.firstName);
        formData.append('lastName', profile.lastName);
        formData.append('city', profile.city);
        formData.append('state', profile.state);
        formData.append('country', profile.country);
        formData.append('workAuthorization', profile.workAuthorization);
        formData.append('employmentType', profile.employmentType);
        
        if (profile.profilePhoto) {
            formData.append('profilePhoto', profile.profilePhoto);
        }
        if (profile.resumeFile) {
            formData.append('resumeFile', profile.resumeFile);
        }
        
        // Handle skills (backend expects List of SkillSaveDto)
        profile.skills.forEach((skill, index) => {
            formData.append(`skills[${index}].name`, skill.name);
            formData.append(`skills[${index}].experienceLevel`, skill.experienceLevel);
            formData.append(`skills[${index}].yearsOfExperience`, skill.yearsOfExperience);
        });

        const response = await apiClient.patch<ApiResponse<any>>('/job-seeker-profile', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Recruiter Profile
    getCurrentRecruiterProfile: async () => {
        const response = await apiClient.get<ApiResponse<RecruiterProfileResponseDto>>('/recruiter-profile/me');
        return response.data;
    },

    saveRecruiterProfile: async (profile: RecruiterProfileUpsertDto) => {
        const formData = new FormData();
        formData.append('firstName', profile.firstName);
        formData.append('lastName', profile.lastName);
        formData.append('city', profile.city);
        formData.append('state', profile.state);
        formData.append('country', profile.country);
        formData.append('company', profile.company);
        
        if (profile.profilePhoto) {
            formData.append('profilePhoto', profile.profilePhoto);
        }

        const response = await apiClient.patch<ApiResponse<void>>('/recruiter-profile', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    }
};
