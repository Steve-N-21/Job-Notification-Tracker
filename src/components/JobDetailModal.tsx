import React from 'react';
import type { Job } from '../types';

interface JobDetailModalProps {
    job: Job | null;
    onClose: () => void;
}

const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, onClose }) => {
    if (!job) return null;

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <div style={{
                backgroundColor: '#fff',
                padding: '2rem',
                borderRadius: '8px',
                maxWidth: '600px',
                width: '90%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative'
            }} onClick={e => e.stopPropagation()}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'none',
                        border: 'none',
                        fontSize: '1.5rem',
                        cursor: 'pointer'
                    }}
                >
                    &times;
                </button>

                <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text)', marginBottom: '0.5rem' }}>{job.title}</h2>
                <h3 style={{ color: 'var(--color-text-muted)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>{job.company} • {job.location}</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Description</h4>
                    <p style={{ lineHeight: '1.6', color: '#444' }}>{job.description}</p>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Skills</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {job.skills.map(skill => (
                            <span key={skill} style={{
                                backgroundColor: '#f0f0f0',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '15px',
                                fontSize: '0.9rem',
                                color: '#555'
                            }}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'center',
                        backgroundColor: 'var(--color-accent)',
                        color: '#fff',
                        padding: '1rem',
                        borderRadius: '4px',
                        textDecoration: 'none',
                        fontWeight: '600'
                    }}
                >
                    Apply Now
                </a>
            </div>
        </div>
    );
};

export default JobDetailModal;
