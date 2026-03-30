import apiClient from '../api/apiClient';
import { ApiResponse, PageResponseDto, JobPostResponseDto } from '../interfaces/job';

export const jobService = {
    // GET all with filters
    getJobs: async (params = {}): Promise<ApiResponse<PageResponseDto<JobPostResponseDto>>> => {
        const response = await apiClient.get('/job-posts/', { params });
        return response.data;
    },

    // GET one by UUID
    getJobById: async (id: string): Promise<ApiResponse<JobPostResponseDto>> => {
        const response = await apiClient.get(`/job-posts/${id}`);
        return response.data;
    },

    // POST - Multipart/form-data
    createJob: async (formData: FormData): Promise<ApiResponse<any>> => {
        const response = await apiClient.post('/job-posts/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // PUT - Update
    updateJob: async (id: string, formData: FormData): Promise<ApiResponse<any>> => {
        const response = await apiClient.put(`/job-posts/${id}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // DELETE
    deleteJob: async (id: string): Promise<ApiResponse<any>> => {
        const response = await apiClient.delete(`/job-posts/${id}`);
        return response.data;
    },

    // Close Job
    closeJob: async (id: string): Promise<ApiResponse<any>> => {
        const response = await apiClient.put(`/job-posts/${id}/close`);
        return response.data;
    },

    // Apply to job - Multipart/form-data
    applyToJob: async (jobId: string, formData: FormData): Promise<ApiResponse<any>> => {
        const response = await apiClient.post(`/jobs/apply/${jobId}`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },
    
    // Get applications
    getApplications: async (params = {}): Promise<ApiResponse<PageResponseDto<any>>> => {
        const response = await apiClient.get('/jobs/applications', { params });
        return response.data;
    },

    // Save job
    saveJob: async (jobId: string): Promise<ApiResponse<any>> => {
        const response = await apiClient.post(`/saved-jobs/${jobId}`);
        return response.data;
    },

    // Get saved jobs
    getSavedJobs: async (params = {}): Promise<ApiResponse<PageResponseDto<any>>> => {
        const response = await apiClient.get('/saved-jobs', { params });
        return response.data;
    }
};