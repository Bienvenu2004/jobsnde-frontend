import apiClient from '../api/apiClient';
import { ApiResponse } from '../interfaces/job'; 
import { 
    UserRole, 
    VerificationType, 
    AuthResponse, 
    UserRegistrationDto,
    RegisterInitDto,
    VerifyEmailDto,
    AuthenticationRequest,
    VerifyDeviceDto,
    ResetPasswordRequest,
    ForgotPasswordRequest,
    UserDto
} from '../interfaces/auth';

const AUTH_BASE = '/auth';

export const authService = {
    // Registration
    requestEmailVerification: async (email: string) => {
        const request: RegisterInitDto = { email };
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/request-email-verification`, request);
    },

    resendVerification: async (email: string, type: VerificationType = VerificationType.EMAIL_REGISTRATION) => {
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/resend-verification/${email}?type=${type}`);
    },

    verifyEmail: async (data: VerifyEmailDto) => {
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/verify-email`, data);
    },

    register: async (data: UserRegistrationDto) => {
        return apiClient.post<ApiResponse<{id: string, message: string}>>(`${AUTH_BASE}/register`, data);
    },

    // Login
    login: async (credentials: AuthenticationRequest) => {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(`${AUTH_BASE}/login`, credentials);
        return response.data;
    },

    verifyDevice: async (data: VerifyDeviceDto) => {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(`${AUTH_BASE}/verify-device`, data);
        return response.data;
    },

    requestDeviceVerification: async (credentials: AuthenticationRequest) => {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(`${AUTH_BASE}/request-device-verification`, credentials);
        return response.data;
    },

    // Password Management
    forgotPassword: async (email: string) => {
        const request: ForgotPasswordRequest = { email };
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/forgot-password`, request);
    },

    resetPassword: async (data: ResetPasswordRequest) => {
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/reset-password`, data);
    },

    // Utility
    validateEmail: async (email: string) => {
        const response = await apiClient.get<ApiResponse<boolean>>(`${AUTH_BASE}/validate-email/${email}`);
        return response.data;
    },

    logout: async () => {
        return apiClient.post<ApiResponse<void>>(`${AUTH_BASE}/logout`);
    }
};