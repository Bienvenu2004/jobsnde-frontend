export enum UserRole {
    RECRUITER = 'RECRUITER',
    JOB_SEEKER = 'JOB_SEEKER'
}

export enum VerificationType {
    EMAIL_REGISTRATION = 'EMAIL_REGISTRATION',
    PASSWORD_RESET = 'PASSWORD_RESET',
    NEW_DEVICE_LOGIN = 'NEW_DEVICE_LOGIN',
    EMAIL_CHANGE = 'EMAIL_CHANGE',
    TWO_FACTOR_AUTH = 'TWO_FACTOR_AUTH'
}

export interface AuthResponse {
    accessToken: string;
    refreshToken: string;
    requiresDeviceVerification: boolean;
    deviceId?: string;
    email?: string;
    user?: UserDto;
}

export interface UserRegistrationDto {
    email: string;
    password: string;
    role: UserRole;
}

export interface RegisterInitDto {
    email: string;
}

export interface VerifyEmailDto {
    email: string;
    verificationCode: string;
    verificationType: VerificationType;
}

export interface AuthenticationRequest {
    email: string;
    password: string;
}

export interface VerifyDeviceDto {
    email: string;
    verificationCode: string;
    deviceId: string;
}

export interface ResetPasswordRequest {
    email: string;
    newPassword: string;
    confirmNewPassword: string;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface UserDto {
    id: string;
    email: string;
    role: UserRole;
    firstName?: string;
    lastName?: string;
    enabled: boolean;
}