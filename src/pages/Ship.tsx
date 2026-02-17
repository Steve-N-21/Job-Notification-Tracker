import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Ship: React.FC = () => {
    const [locked, setLocked] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerTestStatus');
        if (stored) {
            try {
                const checks = JSON.parse(stored);
                // Hardcoded 10 items based on TestChecklist
                const count = Object.values(checks).filter(Boolean).length;
                if (count === 10) {
                    setLocked(false);
                }
            } catch (e) {
                console.error("Failed to check lock status", e);
            }
        }
    }, []);

    if (locked) {
        return (
            <div style={{
                maxWidth: '600px',
                margin: '4rem auto',
                textAlign: 'center',
                padding: '3rem',
                backgroundColor: '#fff',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔒</div>
                <h1 style={{ fontFamily: 'var(--font-serif)', marginBottom: '1rem' }}>Ship Locked</h1>
                <p style={{ color: '#666', marginBottom: '2rem' }}>
                    You cannot ship the application until all verification tests have passed.
                </p>
                <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: '#fff3e0', color: '#e65100', borderRadius: '4px' }}>
                    Resolve all items in the Test Checklist to unlock.
                </div>
                <Link
                    to="/jt/07-test"
                    style={{
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'var(--color-accent)',
                        color: '#fff',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontWeight: '500'
                    }}
                >
                    Go to Test Checklist
                </Link>
            </div>
        );
    }

    return (
        <div style={{
            maxWidth: '800px',
            margin: '4rem auto',
            textAlign: 'center',
            animation: 'fadeIn 0.8s ease-out'
        }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀</div>
            <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '3rem',
                marginBottom: '1rem',
                color: '#2e7d32'
            }}>
                Ready to Ship!
            </h1>
            <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '3rem' }}>
                All systems are go. The Job Notification Tracker is verified and ready for deployment.
            </p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '2rem',
                textAlign: 'left'
            }}>
                <ShipCard title="Quality Assured" icon="✓" desc="10/10 Tests Passed" />
                <ShipCard title="Performance" icon="⚡" desc="Optimization Complete" />
                <ShipCard title="Stability" icon="🛡️" desc="Guardrails Active" />
            </div>

            <div style={{ marginTop: '4rem' }}>
                <Link to="/dashboard" style={{ color: 'var(--color-text-muted)', textDecoration: 'none', borderBottom: '1px solid #ccc' }}>
                    Back to Dashboard
                </Link>
            </div>

            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

const ShipCard: React.FC<{ title: string, icon: string, desc: string }> = ({ title, icon, desc }) => (
    <div style={{ backgroundColor: '#fff', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--color-accent)' }}>{icon}</div>
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{title}</h3>
        <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>{desc}</p>
    </div>
);

export default Ship;
