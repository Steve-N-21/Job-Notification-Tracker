import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface TestItem {
    id: number;
    label: string;
    instructions?: string;
}

const TEST_ITEMS: TestItem[] = [
    { id: 1, label: 'Preferences persist after refresh', instructions: 'Go to Settings, save preferences, refresh page. Config should remains.' },
    { id: 2, label: 'Match score calculates correctly', instructions: 'Check Dashboard jobs against Settings criteria. Scores should reflect rules.' },
    { id: 3, label: '"Show only matches" toggle works', instructions: 'Enable toggle on Dashboard. Low scoring jobs should disappear.' },
    { id: 4, label: 'Save job persists after refresh', instructions: 'Save a job, refresh. Heart icon should remain filled.' },
    { id: 5, label: 'Apply opens in new tab', instructions: 'Click "Apply". Should open target URL in new tab.' },
    { id: 6, label: 'Status update persists after refresh', instructions: 'Change job status (e.g. Applied), refresh. Status should remain.' },
    { id: 7, label: 'Status filter works correctly', instructions: 'Filter by "Applied". Only applied jobs should show.' },
    { id: 8, label: 'Digest generates top 10 by score', instructions: 'Check Digest page. Jobs should be high scorers.' },
    { id: 9, label: 'Digest persists for the day', instructions: 'Refresh Digest page. List should not change/regenerate.' },
    { id: 10, label: 'No console errors on main pages', instructions: 'Open DevTools console. Navigate around. Verify clean console.' },
];

const TestChecklist: React.FC = () => {
    const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

    useEffect(() => {
        const stored = localStorage.getItem('jobTrackerTestStatus');
        if (stored) {
            try {
                setCheckedItems(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to load test status", e);
            }
        }
    }, []);

    const toggleItem = (id: number) => {
        setCheckedItems(prev => {
            const next = { ...prev, [id]: !prev[id] };
            localStorage.setItem('jobTrackerTestStatus', JSON.stringify(next));
            return next;
        });
    };

    const resetTests = () => {
        if (window.confirm("Are you sure you want to reset all test progress?")) {
            setCheckedItems({});
            localStorage.removeItem('jobTrackerTestStatus');
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const totalCount = TEST_ITEMS.length;
    const isReadyToShip = checkedCount === totalCount;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
                borderBottom: '1px solid #eee',
                paddingBottom: '1rem'
            }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', margin: 0 }}>Test Checklist</h1>
                <div style={{ textAlign: 'right' }}>
                    <div style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: isReadyToShip ? '#4caf50' : '#ff9800'
                    }}>
                        Tests Passed: {checkedCount} / {totalCount}
                    </div>
                    {!isReadyToShip && (
                        <div style={{ fontSize: '0.85rem', color: '#f44336' }}>
                            Resolve all issues before shipping.
                        </div>
                    )}
                </div>
            </div>

            <div style={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                {TEST_ITEMS.map((item) => (
                    <div key={item.id} style={{
                        padding: '1rem 1.5rem',
                        borderBottom: '1px solid #f0f0f0',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        transition: 'background-color 0.2s',
                        backgroundColor: checkedItems[item.id] ? '#f9fafb' : '#fff'
                    }}>
                        <input
                            type="checkbox"
                            checked={!!checkedItems[item.id]}
                            onChange={() => toggleItem(item.id)}
                            style={{ marginTop: '0.3rem', transform: 'scale(1.2)', cursor: 'pointer' }}
                        />
                        <div>
                            <div style={{
                                fontWeight: '500',
                                color: checkedItems[item.id] ? '#888' : '#333',
                                textDecoration: checkedItems[item.id] ? 'line-through' : 'none'
                            }}>
                                {item.label}
                            </div>
                            <div style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.25rem' }}>
                                {item.instructions}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                    onClick={resetTests}
                    style={{
                        padding: '0.5rem 1rem',
                        backgroundColor: 'transparent',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        color: '#666',
                        cursor: 'pointer'
                    }}
                >
                    Reset Test Status
                </button>

                <Link
                    to="/jt/08-ship"
                    style={{
                        padding: '0.75rem 2rem',
                        backgroundColor: isReadyToShip ? 'var(--color-accent)' : '#ccc',
                        color: '#fff',
                        textDecoration: 'none',
                        borderRadius: '4px',
                        fontWeight: '600',
                        pointerEvents: isReadyToShip ? 'auto' : 'none',
                        cursor: isReadyToShip ? 'pointer' : 'not-allowed'
                    }}
                >
                    {isReadyToShip ? 'Proceed to Ship 🚀' : 'Ship Locked 🔒'}
                </Link>
            </div>
        </div>
    );
};

export default TestChecklist;
