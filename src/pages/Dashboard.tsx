import React, { useState, useMemo, useEffect } from 'react';
import { JOBS } from '../data/jobs';
import type { FilterState, Job, UserPreferences, JobStatus } from '../types';
import JobCard from '../components/JobCard';
import FilterBar from '../components/FilterBar';
import JobDetailModal from '../components/JobDetailModal';
import { useSavedJobs } from '../hooks/useSavedJobs';
import { useJobStatus } from '../hooks/useJobStatus';
import { calculateMatchScore } from '../utils/scoring';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
    const [filters, setFilters] = useState<FilterState>({
        search: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        status: '',
        sort: 'Latest'
    });
    const [showMatchesOnly, setShowMatchesOnly] = useState(false);
    const [prefs, setPrefs] = useState<UserPreferences | null>(null);
    const [toast, setToast] = useState<{ message: string, type: string } | null>(null);

    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const { isSaved, toggleSave } = useSavedJobs();
    const { getStatus, updateStatus } = useJobStatus();
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerPreferences');
        if (stored) {
            try {
                setPrefs(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to load preferences", e);
            }
        }

        // Listen for status updates
        const handleStatusUpdate = (e: any) => {
            setToast({ message: e.detail.message, type: e.detail.type });
            setTimeout(() => setToast(null), 3000);
        };

        window.addEventListener('jobStatusUpdated', handleStatusUpdate as EventListener);
        return () => window.removeEventListener('jobStatusUpdated', handleStatusUpdate as EventListener);

    }, []);

    const processedJobs = useMemo(() => {
        // Calculate scores for all jobs if prefs exist, otherwise score is 0
        return JOBS.map(job => ({
            ...job,
            matchScore: prefs ? calculateMatchScore(job, prefs) : 0,
            status: getStatus(job.id) // Attach current status
        }));
    }, [prefs, getStatus]); // Depend on getStatus to re-calc when status changes? 
    // Actually getStatus is stable callback, statusMap inside hook changes. 
    // We need to pass statusMap to this component effectively or force re-render.
    // The useJobStatus hook returns statusMap state.

    // Let's grab statusMap directly to ensure reactivity
    const { statusMap } = useJobStatus();
    const reactiveProcessedJobs = useMemo(() => {
        return JOBS.map(job => ({
            ...job,
            matchScore: prefs ? calculateMatchScore(job, prefs) : 0,
            status: statusMap[job.id] || 'Not Applied'
        }));
    }, [prefs, statusMap]);


    const filteredJobs = useMemo(() => {
        let result = [...reactiveProcessedJobs];

        // 1. Basic Filters
        if (filters.search) {
            const q = filters.search.toLowerCase();
            result = result.filter(j =>
                j.title.toLowerCase().includes(q) ||
                j.company.toLowerCase().includes(q)
            );
        }
        if (filters.location) result = result.filter(j => j.location.includes(filters.location));
        if (filters.mode) result = result.filter(j => j.mode === filters.mode);
        if (filters.experience) result = result.filter(j => j.experience === filters.experience);
        if (filters.status) result = result.filter(j => j.status === filters.status);


        // 2. Match Score Filter
        if (showMatchesOnly && prefs) {
            result = result.filter(j => j.matchScore >= prefs.minMatchScore);
        }

        // 3. Sorting
        if (filters.sort === 'Latest') {
            result.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
        } else if (filters.sort === 'Oldest') {
            result.sort((a, b) => b.postedDaysAgo - a.postedDaysAgo);
        } else if (filters.sort === 'Match Score') {
            result.sort((a, b) => b.matchScore - a.matchScore);
        }

        return result;
    }, [reactiveProcessedJobs, filters, showMatchesOnly, prefs]);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', position: 'relative' }}>

            {/* Toast Notification */}
            {toast && (
                <div style={{
                    position: 'fixed',
                    top: '20px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#323232',
                    color: '#fff',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '4px',
                    zIndex: 1000,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                    animation: 'fadeInOut 3s ease-in-out'
                }}>
                    {toast.message}
                </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)' }}>Dashboard</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {prefs ? (
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '500' }}>
                            <input
                                type="checkbox"
                                checked={showMatchesOnly}
                                onChange={(e) => setShowMatchesOnly(e.target.checked)}
                            />
                            Show only jobs above {prefs.minMatchScore}% match
                        </label>
                    ) : (
                        <button
                            onClick={() => navigate('/settings')}
                            style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: 'var(--color-accent)',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '0.9rem'
                            }}
                        >
                            Set Preferences for Matching
                        </button>
                    )}
                    <span style={{ color: 'var(--color-text-muted)' }}>
                        Found {filteredJobs.length} jobs
                    </span>
                </div>
            </div>

            <FilterBar filters={filters} onFilterChange={setFilters} />

            {/* Banner if no preferences set */}
            {!prefs && (
                <div style={{
                    backgroundColor: '#e3f2fd',
                    color: '#0d47a1',
                    padding: '1rem',
                    borderRadius: '8px',
                    marginBottom: '2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <span>Set your preferences to activate intelligent matching.</span>
                    <button
                        onClick={() => navigate('/settings')}
                        style={{
                            background: 'none',
                            border: '1px solid currentColor',
                            borderRadius: '4px',
                            padding: '0.25rem 0.75rem',
                            color: 'inherit',
                            cursor: 'pointer'
                        }}
                    >
                        Go to Settings
                    </button>
                </div>
            )}

            {filteredJobs.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '4rem', color: '#666' }}>
                    <h3>No roles match your criteria.</h3>
                    <p>Adjust filters or lower your match threshold.</p>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {filteredJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={isSaved(job.id)}
                            onToggleSave={toggleSave}
                            onView={setSelectedJob}
                            matchScore={prefs ? job.matchScore : undefined}
                            status={job.status}
                            onStatusChange={updateStatus}
                        />
                    ))}
                </div>
            )}

            {selectedJob && (
                <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
            )}
            <style>{`
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -20px); }
                    10% { opacity: 1; transform: translate(-50%, 0); }
                    90% { opacity: 1; transform: translate(-50%, 0); }
                    100% { opacity: 0; transform: translate(-50%, -20px); }
                }
            `}</style>
        </div>
    );
};

export default Dashboard;
