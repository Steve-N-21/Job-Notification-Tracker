import React from 'react';

interface PlaceholderPageProps {
    title: string;
}

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '3rem', color: '#333', marginTop: '2rem' }}>{title}</h1>
            <p style={{ fontSize: '1.2rem', color: '#666', marginTop: '1rem' }}>
                This section will be built in the next step.
            </p>
        </div>
    );
};

export default PlaceholderPage;
