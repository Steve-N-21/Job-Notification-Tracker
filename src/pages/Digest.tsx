import React, { useState, useEffect } from 'react';
import { JOBS } from '../data/jobs';
import type { Job, UserPreferences } from '../types';
import { calculateMatchScore, getScoreColor } from '../utils/scoring';
import { useJobStatus } from '../hooks/useJobStatus';
import { useNavigate } from 'react-router-dom';

const Digest: React.FC = () => {
    const [digest, setDigest] = useState<Job[] | null>(null);
    const [prefs, setPrefs] = useState<UserPreferences | null>(null);
    const [loading, setLoading] = useState(false);
    const { history } = useJobStatus();
    const navigate = useNavigate();

    const today = new Date().toISOString().split('T')[0];
    const digestKey = `jobTrackerDigest_${today}`;

    useEffect(() => {
        // Load preferences
        const storedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (storedPrefs) {
            setPrefs(JSON.parse(storedPrefs));
        }

        // Load existing digest for today
        const existingDigest = localStorage.getItem(digestKey);
        if (existingDigest) {
            setDigest(JSON.parse(existingDigest));
        }
    }, [digestKey]);

    const generateDigest = () => {
        if (!prefs) return;

        setLoading(true);
        // Simulate processing delay
        setTimeout(() => {
            // Scoring and Filtering Logic
            const scoredJobs = JOBS.map(job => ({
                ...job,
                matchScore: calculateMatchScore(job, prefs)
            }));

            // Filter out low scores (optional, but good for a "digest")
            const candidates = scoredJobs.filter(j => j.matchScore > 0);

            // Sort: Match Score (desc) -> Posted Date (asc - newer first is usually better, but requirements said PostedDaysAgo ASC which means newer)
            candidates.sort((a, b) => {
                if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
                return a.postedDaysAgo - b.postedDaysAgo;
            });

            const top10 = candidates.slice(0, 10);

            setDigest(top10);
            localStorage.setItem(digestKey, JSON.stringify(top10));
            setLoading(false);
        }, 800);
    };

    const handleCopy = () => {
        if (!digest) return;
        const text = digest.map(j =>
            `[${j.matchScore}% Match] ${j.title} at ${j.company} (${j.location})\n${j.applyUrl}`
        ).join('\n\n');

        navigator.clipboard.writeText(text);
        alert('Digest copied to clipboard!');
    };

    const handleEmail = () => {
        if (!digest) return;
        const subject = encodeURIComponent("My 9AM Job Digest");
        const body = encodeURIComponent(
            `Here are your top job matches for ${today}:\n\n` +
            digest.map(j =>
                `${j.title} at ${j.company}\nLocation: ${j.location}\nMatch Score: ${j.matchScore}%\nApply: ${j.applyUrl}`
            ).join('\n\n--------------------------------\n\n')
        );
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    };

    if (!prefs) {
        return (
            <div style={{ maxWidth: '800px', margin: '4rem auto', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Daily Digest</h1>
                <div style={{ padding: '3rem', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginBottom: '1rem', color: '#d32f2f' }}>Preferences Required</h3>
                    <p style={{ marginBottom: '2rem', color: '#666' }}>
                        Set your preferences to generate a personalized daily digest.
                    </p>
                    <button
                        onClick={() => navigate('/settings')}
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: 'var(--color-accent)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '1rem'
                        }}
                    >
                        Go to Settings
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)' }}>Daily Digest</h1>
                <span style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic' }}>
                    Demo Mode: Daily 9AM trigger simulated manually.
                </span>
            </div>

            {/* Status History Section */}
            {history.length > 0 && (
                <div style={{ marginBottom: '3rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-serif)', borderBottom: '1px solid #ddd', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
                        Recent Status Updates
                    </h3>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {history.slice(0, 5).map((log, index) => (
                            <div key={index} style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                backgroundColor: '#fff',
                                padding: '1rem',
                                borderRadius: '4px',
                                borderLeft: `4px solid ${log.status === 'Applied' ? '#2196f3' : log.status === 'Rejected' ? '#f44336' : log.status === 'Selected' ? '#4caf50' : '#ccc'}`
                            }}>
                                <div>
                                    <div style={{ fontWeight: '600' }}>{log.title}</div>
                                    <div style={{ fontSize: '0.9rem', color: '#666' }}>{log.company}</div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{log.status}</div>
                                    <div style={{ fontSize: '0.8rem', color: '#999' }}>{new Date(log.date).toLocaleDateString()}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {!digest ? (
                <div style={{
                    padding: '4rem',
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    border: '1px dashed #ccc',
                    textAlign: 'center'
                }}>
                    <h3 style={{ marginBottom: '1rem', color: '#333' }}>Ready to generate?</h3>
                    <p style={{ marginBottom: '2rem', color: '#666' }}>
                        Create your curated list of top matches for today.
                    </p>
                    <button
                        onClick={generateDigest}
                        disabled={loading}
                        style={{
                            padding: '1rem 2rem',
                            backgroundColor: 'var(--color-text)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '1.1rem',
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        {loading ? 'Generating...' : "Generate Today's 9AM Digest (Simulated)"}
                    </button>
                </div>
            ) : (
                <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
                    {/* Action Bar */}
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', justifyContent: 'flex-end' }}>
                        <button
                            onClick={handleCopy}
                            style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#fff',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                color: '#555'
                            }}
                        >
                            📋 Copy Digest
                        </button>
                        <button
                            onClick={handleEmail}
                            style={{
                                padding: '0.5rem 1rem',
                                backgroundColor: '#fff',
                                border: '1px solid #ddd',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                color: '#555'
                            }}
                        >
                            ✉️ Create Email Draft
                        </button>
                    </div>

                    {/* Email Style Card */}
                    <div style={{
                        backgroundColor: '#fff',
                        padding: '3rem',
                        borderRadius: '8px',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                        borderTop: '6px solid var(--color-accent)'
                    }}>
                        <div style={{ borderBottom: '1px solid #eee', paddingBottom: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: '#333', marginBottom: '0.5rem' }}>
                                Top 10 Jobs For You — 9AM Digest
                            </h2>
                            <p style={{ color: '#888', fontSize: '0.95rem' }}>
                                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>

                        {digest.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>
                                <p>No matching roles found today based on your preferences.</p>
                                <p>Check back tomorrow or broaden your criteria.</p>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {digest.map(job => (
                                    <div key={job.id} style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        padding: '1.5rem',
                                        backgroundColor: '#f9f9f9',
                                        borderRadius: '6px',
                                        border: '1px solid #eee'
                                    }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                                                <h4 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--color-text)' }}>
                                                    {job.title}
                                                </h4>
                                                {/* @ts-ignore - matchScore is injected */}
                                                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: getScoreColor(job.matchScore) }}>
                                                    {/* @ts-ignore */}
                                                    {job.matchScore}% Match
                                                </span>
                                            </div>
                                            <div style={{ color: '#555', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                                                {job.company} • {job.location}
                                            </div>
                                            <div style={{ color: '#888', fontSize: '0.85rem' }}>
                                                {job.experience} • {job.mode}
                                            </div>
                                        </div>
                                        <a
                                            href={job.applyUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{
                                                padding: '0.5rem 1.25rem',
                                                backgroundColor: 'var(--color-text)',
                                                color: '#fff',
                                                textDecoration: 'none',
                                                borderRadius: '4px',
                                                fontSize: '0.9rem',
                                                marginLeft: '1rem',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            Apply Now
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #eee', textAlign: 'center', color: '#999', fontSize: '0.85rem' }}>
                            <p>This digest was generated based on your preferences.</p>
                            <p>KodNest Job Tracker Premium • {new Date().getFullYear()}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Styles for simple animation */}
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default Digest;
