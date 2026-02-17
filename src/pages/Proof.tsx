import React, { useState, useEffect } from 'react';

interface Links {
    lovable: string;
    github: string;
    deployed: string;
}

const STEPS = [
    { id: 1, label: 'Project Setup & Routing', status: 'Completed' },
    { id: 2, label: 'Premium Design System', status: 'Completed' },
    { id: 3, label: 'Real Job Data & Types', status: 'Completed' },
    { id: 4, label: 'Saved Jobs (LocalStorage)', status: 'Completed' },
    { id: 5, label: 'Preference & Scoring Engine', status: 'Completed' },
    { id: 6, label: 'Daily Digest Simulation', status: 'Completed' },
    { id: 7, label: 'Status Tracking System', status: 'Completed' },
    { id: 8, label: 'Test Checklist Verification', status: 'Pending' }, // Dynamic based on tests
];

const Proof: React.FC = () => {
    const [links, setLinks] = useState<Links>({ lovable: '', github: '', deployed: '' });
    const [testCount, setTestCount] = useState(0);
    const [shipped, setShipped] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // Load saved links
        const storedLinks = localStorage.getItem('jobTrackerProofLinks');
        if (storedLinks) {
            setLinks(JSON.parse(storedLinks));
        }

        // Check Test Status
        const storedTests = localStorage.getItem('jobTrackerTestStatus');
        let passedTests = 0;
        if (storedTests) {
            try {
                const checks = JSON.parse(storedTests);
                passedTests = Object.values(checks).filter(Boolean).length;
            } catch (e) { console.error(e); }
        }
        setTestCount(passedTests);
    }, []);

    // Effect to check "Shipped" status whenever links or tests change
    useEffect(() => {
        const isValidUrl = (url: string) => {
            try { return Boolean(new URL(url)); } catch (e) { return false; }
        };

        const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);
        const allTestsPassed = testCount === 10;

        setShipped(allLinksValid && allTestsPassed);
    }, [links, testCount]);

    const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const newLinks = { ...links, [name]: value };
        setLinks(newLinks);
        localStorage.setItem('jobTrackerProofLinks', JSON.stringify(newLinks));
    };

    const copySubmission = () => {
        const text = `
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
`.trim();

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            {/* Header Section */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem',
                borderBottom: '1px solid #eee',
                paddingBottom: '1rem'
            }}>
                <div>
                    <h1 style={{ fontFamily: 'var(--font-serif)', margin: '0 0 0.5rem 0' }}>Proof of Work</h1>
                    <div style={{ color: '#666' }}>Project 1 — Job Notification Tracker</div>
                </div>
                <div style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    backgroundColor: shipped ? '#e8f5e9' : '#fff3e0',
                    color: shipped ? '#2e7d32' : '#e65100',
                    border: `1px solid ${shipped ? '#2e7d32' : '#e65100'}`
                }}>
                    {shipped ? '✓ Shipped' : 'In Progress'}
                </div>
            </div>

            {/* A) Step Summary */}
            <div style={{ marginBottom: '3rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Step Completion Summary</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                    {STEPS.map(step => {
                        const isCompleted = step.id === 8 ? testCount === 10 : true;
                        return (
                            <div key={step.id} style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: '1rem',
                                backgroundColor: '#fff',
                                borderRadius: '6px',
                                border: '1px solid #f0f0f0',
                                opacity: isCompleted ? 1 : 0.7
                            }}>
                                <span style={{ fontWeight: '500' }}>{step.id}. {step.label}</span>
                                <span style={{
                                    color: isCompleted ? '#4caf50' : '#ff9800',
                                    fontWeight: '600',
                                    fontSize: '0.9rem'
                                }}>
                                    {isCompleted ? 'Completed' : 'Pending'}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* B) Artifact Collection */}
            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', marginBottom: '3rem' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1.5rem' }}>Artifact Collection</h3>
                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Lovable Project Link</label>
                        <input
                            type="url"
                            name="lovable"
                            placeholder="https://lovable.dev/..."
                            value={links.lovable}
                            onChange={handleLinkChange}
                            style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>GitHub Repository Link</label>
                        <input
                            type="url"
                            name="github"
                            placeholder="https://github.com/..."
                            value={links.github}
                            onChange={handleLinkChange}
                            style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Deployed URL</label>
                        <input
                            type="url"
                            name="deployed"
                            placeholder="https://vercel.app/..."
                            value={links.deployed}
                            onChange={handleLinkChange}
                            style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                    </div>
                </div>
            </div>

            {/* Submission Section */}
            <div style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                    {!shipped ? (
                        <span>⚠️ Complete all tests and provide valid links to enable submission.</span>
                    ) : (
                        <span style={{ color: '#2e7d32', fontWeight: '600' }}>Project 1 Shipped Successfully.</span>
                    )}
                </div>

                <button
                    onClick={copySubmission}
                    disabled={!shipped}
                    style={{
                        padding: '1rem 3rem',
                        backgroundColor: shipped ? 'var(--color-accent)' : '#e0e0e0',
                        color: shipped ? '#fff' : '#999',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        cursor: shipped ? 'pointer' : 'not-allowed',
                        transition: 'all 0.2s',
                        boxShadow: shipped ? '0 4px 12px rgba(139,0,0,0.2)' : 'none'
                    }}
                >
                    {copied ? 'Copied to Clipboard!' : 'Copy Final Submission'}
                </button>
            </div>
        </div>
    );
};

export default Proof;
