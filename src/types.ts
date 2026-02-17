export interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    mode: 'Remote' | 'Hybrid' | 'Onsite';
    experience: 'Fresher' | '0-1 Years' | '1-3 Years' | '3-5 Years' | '5+ Years';
    skills: string[];
    source: 'LinkedIn' | 'Naukri' | 'Indeed' | 'Company Career Page';
    postedDaysAgo: number;
    salaryRange: string;
    applyUrl: string;
    description: string;
}

export interface FilterState {
    search: string;
    location: string;
    mode: string;
    experience: string;
    source: string;
    sort: string;
    status: string;
}

export type JobStatus = 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';

export interface UserPreferences {
    roleKeywords: string[];
    preferredLocations: string[];
    preferredMode: string[];
    experienceLevel: string;
    skills: string[];
    minMatchScore: number;
}
