import type { Job, UserPreferences } from '../types';

export const calculateMatchScore = (job: Job, prefs: UserPreferences): number => {
    let score = 0;

    // 1. Role Keyword Match (+25)
    // Check if any keyword matches title (case-insensitive)
    const titleLower = job.title.toLowerCase();
    const titleMatch = prefs.roleKeywords.some(keyword =>
        keyword.trim() && titleLower.includes(keyword.trim().toLowerCase())
    );
    if (titleMatch) score += 25;

    // 2. Description Match (+15)
    // Check if any keyword matches description
    const descLower = job.description.toLowerCase();
    const descMatch = prefs.roleKeywords.some(keyword =>
        keyword.trim() && descLower.includes(keyword.trim().toLowerCase())
    );
    if (descMatch) score += 15;

    // 3. Location Match (+15)
    if (prefs.preferredLocations.some(loc =>
        loc.trim() && job.location.toLowerCase().includes(loc.trim().toLowerCase())
    )) {
        score += 15;
    }

    // 4. Mode Match (+10)
    if (prefs.preferredMode.includes(job.mode)) {
        score += 10;
    }

    // 5. Experience Match (+10)
    if (prefs.experienceLevel === job.experience) {
        score += 10;
    }

    // 6. Skill Overlap (+15)
    // Check if any user skill matches job skills
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const skillMatch = prefs.skills.some(userSkill =>
        userSkill.trim() && jobSkillsLower.includes(userSkill.trim().toLowerCase())
    );
    if (skillMatch) score += 15;

    // 7. Recency Boost (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 8. Source Boost (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100);
};

export const getScoreColor = (score: number): string => {
    if (score >= 80) return '#4caf50'; // Green
    if (score >= 60) return '#ff9800'; // Amber
    if (score >= 40) return '#9e9e9e'; // Neutral
    return '#e0e0e0'; // Grey
};
