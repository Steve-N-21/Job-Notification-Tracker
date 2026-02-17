import React from 'react';
import type { Job, JobStatus } from '../types';
import { getScoreColor } from '../utils/scoring';

interface JobCardProps {
    job: Job;
    isSaved: boolean;
    onToggleSave: (id: string) => void;
    onView: (job: Job) => void;
    matchScore?: number;
    status: JobStatus;
    onStatusChange: (id: string, title: string, company: string, status: JobStatus) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSaved, onToggleSave, onView, matchScore, status, onStatusChange }) => {

    const getStatusColor = (s: JobStatus) => {
        switch (s) {
            case 'Applied': return '#2196f3'; // Blue
            case 'Rejected': return '#f44336'; // Red
            case 'Selected': return '#4caf50'; // Green
            default: return '#9e9e9e'; // Neutral
        }
    };

    return (
        <div style={{
            backgroundColor: '#fff',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            transition: 'transform 0.2s, box-shadow 0.2s',
            cursor: 'pointer',
            position: 'relative'
        }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
            }}>

            <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {matchScore !== undefined && (
                    <span style={{
                        fontSize: '0.85rem',
                        backgroundColor: getScoreColor(matchScore),
                        color: '#fff',
                        padding: '0.25rem 0.6rem',
                        borderRadius: '12px',
                        fontWeight: '600'
                    }}>
                        {matchScore}% Match
                    </span>
                )}
            </div>

            <div onClick={() => onView(job)}>
                <h3 style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.25rem',
                    marginBottom: '0.5rem',
                    color: 'var(--color-text)',
                    marginTop: '1.5rem', // Make room for badges
                    paddingRight: '2rem'
                }}>
                    {job.title}
                </h3>
                <p style={{ fontWeight: '500', marginBottom: '1rem', color: '#555' }}>
                    {job.company}
                </p>

                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    fontSize: '0.9rem',
                    color: '#666'
                }}>
                    <span>📍 {job.location}</span>
                    <span>💼 {job.mode}</span>
                    <span>🎓 {job.experience}</span>
                    <span style={{
                        backgroundColor: '#f4f4f4',
                        padding: '0 0.25rem',
                        borderRadius: '4px'
                    }}>
                        {job.source}
                    </span>
                </div>

                <p style={{ fontWeight: '600', color: 'var(--color-accent)', marginBottom: '1rem' }}>
                    {job.salaryRange}
                </p>
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                marginTop: 'auto',
                borderTop: '1px solid #f0f0f0',
                paddingTop: '1rem'
            }}>
                {/* Status Selector */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.8rem', color: '#888' }}>Status:</span>
                    <select
                        value={status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => onStatusChange(job.id, job.title, job.company, e.target.value as JobStatus)}
                        style={{
                            padding: '0.25rem 0.5rem',
                            borderRadius: '4px',
                            border: `1px solid ${getStatusColor(status)}`,
                            color: getStatusColor(status),
                            fontWeight: '600',
                            fontSize: '0.8rem',
                            backgroundColor: '#fff',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="Not Applied">Not Applied</option>
                        <option value="Applied">Applied</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Selected">Selected</option>
                    </select>
                </div>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
                    <span style={{ fontSize: '0.85rem', color: '#999' }}>
                        {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} d ago`}
                    </span>

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleSave(job.id);
                            }}
                            style={{
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '1px solid #ddd',
                                backgroundColor: isSaved ? '#ffebee' : 'transparent',
                                color: isSaved ? 'var(--color-accent)' : '#666',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontSize: '1.2rem',
                                lineHeight: '1rem'
                            }}
                            title={isSaved ? "Unsave" : "Save"}
                        >
                            {isSaved ? '♥' : '♡'}
                        </button>

                        <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '4px',
                                backgroundColor: 'var(--color-accent)',
                                color: '#fff',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '500'
                            }}
                        >
                            Apply
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
