/**
 * Shared Enums
 */
export enum JobType {
    FULL_TIME = 'FULL_TIME',
    PART_TIME = 'PART_TIME',
    CONTRACT = 'CONTRACT',
    TEMPORARY = 'TEMPORARY',
    INTERN = 'INTERN',
    FREELANCE = 'FREELANCE',
    REMOTE = 'REMOTE'
}

export enum SalaryCurrency {
    XAF = 'XAF',
    USD = 'USD',
    EUR = 'EUR'
}

export enum JobSite {
    ON_SITE = 'ON_SITE',
    REMOTE = 'REMOTE',
    HYBRID = 'HYBRID'
}

/**
 * Common Sub-DTOs
 */
export interface JobLocationDto {
    city: string;
    state: string;
    country: string;
}

export interface FileDto {
    id: string; // UUID
    name: string;
    url: string;
    type: string;
    ownerId?: string;
    size?: number;
    ownerType?: string;
}

/**
 * Read/Response DTOs (Matching JobPostResponseDto)
 */
export interface JobCompanyResponseDto {
    name: string;
    logo?: FileDto;
}

export interface JobPostResponseDto {
    totalCandidates: number;
    jobPostId: string; // UUID
    jobTitle: string;
    jobLocation: JobLocationDto;
    jobCompany: JobCompanyResponseDto;
}

/**
 * Write/Request DTOs (Matching JobPostActivityUpsertDto)
 */
export interface JobCompanyDto {
    name: string;
    logo?: File | null; // Used for MultipartFile upload in React
}

export interface JobPostActivityUpsertDto {
    id?: string; // UUID
    location: JobLocationDto;
    company: JobCompanyDto;
    filesToRemove?: string[];
    isActive: boolean;
    isSaved: boolean;
    description: string;
    type: JobType;
    salary: number;
    salaryCurrency: SalaryCurrency;
    site: JobSite;
    title: string;
    createdDaysAgo?: number;
    benefits?: string;
    views?: number;
}

/**
 * API Wrapper Structures
 */
export interface PageResponseDto<T> {
    content: T[];
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
    isLast: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

/**
 * Filter DTO (Matching JobActivityFilterDto)
 */
export interface JobActivityFilterDto {
    companyCity?: string;
    companyState?: string;
    companyCountry?: string;
    companyName?: string;
    isActive?: boolean;
    isSaved?: boolean;
    descriptionOfJob?: string;
    jobType?: JobType;
    salary?: number;
    salaryCurrency?: SalaryCurrency;
    jobSite?: JobSite;
    postedDate?: string; // Format: dd-MM-yyyy
    jobTitle?: string;
    createdDaysAgo?: number;
    pageNo?: number;
    pageSize?: number;
    sortBy?: string;
    sortDir?: string;
}