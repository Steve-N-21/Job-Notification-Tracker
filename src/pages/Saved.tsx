import React, { useState } from 'react';
import { JOBS } from '../data/jobs';
import { useSavedJobs } from '../hooks/useSavedJobs';
import JobCard from '../components/JobCard';
import JobDetailModal from '../components/JobDetailModal';
import type { Job } from '../types';
import { useNavigate } from 'react-router-dom';

const Saved: React.FC = () => {
    const { savedJobIds, isSaved, toggleSave } = useSavedJobs();
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const navigate = useNavigate();

    const savedJobs = JOBS.filter(job => savedJobIds.includes(job.id));

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '2rem' }}>Saved Jobs</h1>

            {savedJobs.length === 0 ? (
                <div style={{
                    padding: '4rem',
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px dashed #ccc',
                    textAlign: 'center',
                    color: 'var(--color-text-muted)'
                }}>
                    <p style={{ marginBottom: '1rem' }}>No saved jobs yet.</p>
                    <button
                        onClick={() => navigate('/dashboard')}
                        style={{
                            padding: '0.5rem 1rem',
                            backgroundColor: 'var(--color-accent)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Browse Jobs
                    </button>
                </div>
            ) : (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem'
                }}>
                    {savedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={isSaved(job.id)}
                            onToggleSave={toggleSave}
                            onView={setSelectedJob}
                        />
                    ))}
                </div>
            )}

            {selectedJob && (
                <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
            )}
        </div>
    );
};

export default Saved;
