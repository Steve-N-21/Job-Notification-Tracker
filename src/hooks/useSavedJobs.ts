import { useState, useEffect } from 'react';

const STORAGE_KEY = 'kodnest_saved_jobs';

export const useSavedJobs = () => {
    const [savedJobIds, setSavedJobIds] = useState<string[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                setSavedJobIds(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse saved jobs', e);
            }
        }
    }, []);

    const saveJob = (id: string) => {
        const updated = [...savedJobIds, id];
        setSavedJobIds(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    const removeJob = (id: string) => {
        const updated = savedJobIds.filter(savedId => savedId !== id);
        setSavedJobIds(updated);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    };

    const isSaved = (id: string) => savedJobIds.includes(id);

    const toggleSave = (id: string) => {
        if (isSaved(id)) {
            removeJob(id);
        } else {
            saveJob(id);
        }
    };

    return { savedJobIds, saveJob, removeJob, isSaved, toggleSave };
};
