import apiClient from '../api/apiClient';
import { ApiResponse } from '../interfaces/job';

export interface DashboardStats {
    totalApplications: number;
    totalJobs: number;
    totalViews: number;
    // Add other fields as needed
}

export const analyticsService = {
    getDashboardStats: async (): Promise<ApiResponse<DashboardStats>> => {
        const response = await apiClient.get('/analytics/dashboard');
        return response.data;
    }
};
