import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyItems: 'center',
            alignItems: 'center',
            padding: '4rem 2rem',
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto',
            minHeight: '80vh',
            justifyContent: 'center'
        }}>
            <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '3.5rem',
                color: 'var(--color-text)',
                marginBottom: '1rem',
                lineHeight: '1.2'
            }}>
                Stop Missing The Right Jobs.
            </h1>

            <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1.25rem',
                color: 'var(--color-text-muted)',
                marginBottom: '3rem',
                maxWidth: '600px'
            }}>
                Precision-matched job discovery delivered daily at 9AM.
            </p>

            <button
                onClick={() => navigate('/settings')}
                style={{
                    backgroundColor: 'var(--color-accent)',
                    color: 'var(--color-white)',
                    border: 'none',
                    padding: '1rem 2.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-sans)',
                    transition: 'opacity 0.2s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.opacity = '0.9'}
                onMouseOut={(e) => e.currentTarget.style.opacity = '1'}
            >
                Start Tracking
            </button>
        </div>
    );
};

export default LandingPage;
