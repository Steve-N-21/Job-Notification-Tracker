import React, { useState, useEffect } from 'react';
import type { UserPreferences } from '../types';

const Settings: React.FC = () => {
    const defaultPrefs: UserPreferences = {
        roleKeywords: [],
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: '',
        skills: [],
        minMatchScore: 40
    };

    const [prefs, setPrefs] = useState<UserPreferences>(defaultPrefs);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerPreferences');
        if (stored) {
            try {
                setPrefs(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to load preferences", e);
            }
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setPrefs(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof UserPreferences) => {
        const value = e.target.value.split(',').map(item => item.trim()); // Keep empty strings for now to allow typing
        setPrefs(prev => ({ ...prev, [field]: value }));
    };

    // Helper to handle text input for arrays (joined by commas)
    const handleTextArrayChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'roleKeywords' | 'skills' | 'preferredLocations') => {
        const val = e.target.value;
        setPrefs(prev => ({ ...prev, [field]: val ? val.split(',') : [] }));
    };

    const handleCheckboxChange = (mode: string) => {
        setPrefs(prev => {
            const current = prev.preferredMode;
            if (current.includes(mode)) {
                return { ...prev, preferredMode: current.filter(m => m !== mode) };
            } else {
                return { ...prev, preferredMode: [...current, mode] };
            }
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(prefs));
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    const inputStyle = {
        width: '100%',
        padding: '0.8rem',
        marginBottom: '1.5rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        backgroundColor: '#fff',
        fontFamily: 'var(--font-sans)',
        fontSize: '1rem'
    };

    const labelStyle = {
        display: 'block',
        marginBottom: '0.5rem',
        fontWeight: '500',
        color: 'var(--color-text)',
        fontFamily: 'var(--font-sans)'
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2.5rem',
                marginBottom: '2rem',
                borderBottom: '1px solid #eee',
                paddingBottom: '1rem'
            }}>
                Preferences
            </h1>

            {saved && (
                <div style={{
                    backgroundColor: '#e8f5e9',
                    color: '#2e7d32',
                    padding: '1rem',
                    borderRadius: '4px',
                    marginBottom: '2rem',
                    textAlign: 'center'
                }}>
                    Preferences saved successfully!
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div>
                    <label style={labelStyle}>Role Keywords (comma separated)</label>
                    <input
                        type="text"
                        placeholder="e.g. Senior Frontend Engineer, Product Manager"
                        value={prefs.roleKeywords.join(', ')}
                        onChange={(e) => handleTextArrayChange(e, 'roleKeywords')}
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label style={labelStyle}>Preferred Locations (comma separated)</label>
                    <input
                        type="text"
                        placeholder="e.g. Bangalore, Hyderabad, Remote"
                        value={prefs.preferredLocations.join(', ')}
                        onChange={(e) => handleTextArrayChange(e, 'preferredLocations')}
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={labelStyle}>Preferred Mode</label>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                            <label key={mode} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                <input
                                    type="checkbox"
                                    checked={prefs.preferredMode.includes(mode)}
                                    onChange={() => handleCheckboxChange(mode)}
                                />
                                {mode}
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label style={labelStyle}>Experience Level</label>
                    <select
                        name="experienceLevel"
                        value={prefs.experienceLevel}
                        onChange={handleChange}
                        style={inputStyle}
                    >
                        <option value="">Select Level</option>
                        <option value="Fresher">Fresher</option>
                        <option value="0-1 Years">0-1 Years</option>
                        <option value="1-3 Years">1-3 Years</option>
                        <option value="3-5 Years">3-5 Years</option>
                        <option value="5+ Years">5+ Years</option>
                    </select>
                </div>

                <div>
                    <label style={labelStyle}>Key Skills (comma separated)</label>
                    <input
                        type="text"
                        placeholder="e.g. React, Python, AWS"
                        value={prefs.skills.join(', ')}
                        onChange={(e) => handleTextArrayChange(e, 'skills')}
                        style={inputStyle}
                    />
                </div>

                <div>
                    <label style={labelStyle}>Minimum Match Score: {prefs.minMatchScore}</label>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        name="minMatchScore"
                        value={prefs.minMatchScore}
                        onChange={handleChange}
                        style={{ width: '100%', marginBottom: '1.5rem', cursor: 'pointer' }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        backgroundColor: 'var(--color-accent)',
                        color: '#fff',
                        border: 'none',
                        padding: '1rem 2rem',
                        fontSize: '1.1rem',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        width: '100%',
                        fontWeight: '600'
                    }}
                >
                    Save Preferences
                </button>
            </form>
        </div>
    );
};

export default Settings;
