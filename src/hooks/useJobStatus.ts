import { useState, useEffect, useCallback } from 'react';
import type { JobStatus } from '../types';

export interface StatusUpdate {
    jobId: string;
    title: string;
    company: string;
    status: JobStatus;
    date: string;
}

export const useJobStatus = () => {
    const [statusMap, setStatusMap] = useState<Record<string, JobStatus>>({});
    const [history, setHistory] = useState<StatusUpdate[]>([]);

    useEffect(() => {
        const storedStatus = localStorage.getItem('jobTrackerStatus');
        if (storedStatus) {
            try {
                setStatusMap(JSON.parse(storedStatus));
            } catch (e) {
                console.error("Failed to parse status map", e);
            }
        }

        const storedHistory = localStorage.getItem('jobTrackerStatusHistory');
        if (storedHistory) {
            try {
                setHistory(JSON.parse(storedHistory));
            } catch (e) {
                console.error("Failed to parse status history", e);
            }
        }
    }, []);

    const updateStatus = useCallback((jobId: string, title: string, company: string, newStatus: JobStatus) => {
        setStatusMap(prev => {
            const next = { ...prev, [jobId]: newStatus };
            localStorage.setItem('jobTrackerStatus', JSON.stringify(next));
            return next;
        });

        const update: StatusUpdate = {
            jobId,
            title,
            company,
            status: newStatus,
            date: new Date().toISOString()
        };

        setHistory(prev => {
            const next = [update, ...prev];
            localStorage.setItem('jobTrackerStatusHistory', JSON.stringify(next));
            return next;
        });

        // Trigger a custom event for toast notifications
        const event = new CustomEvent('jobStatusUpdated', {
            detail: { message: `Status updated: ${newStatus}`, type: newStatus }
        });
        window.dispatchEvent(event);

    }, []);

    const getStatus = useCallback((jobId: string): JobStatus => {
        return statusMap[jobId] || 'Not Applied';
    }, [statusMap]);

    return {
        statusMap,
        history,
        updateStatus,
        getStatus
    };
};
