import React from 'react';
import type { FilterState } from '../types';

interface FilterBarProps {
    filters: FilterState;
    onFilterChange: (filters: FilterState) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        onFilterChange({ ...filters, [name]: value });
    };

    const inputStyle = {
        padding: '0.6rem',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9rem',
        minWidth: '150px'
    };

    return (
        <div style={{
            backgroundColor: '#fff',
            padding: '1rem',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            marginBottom: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center'
        }}>
            <input
                type="text"
                name="search"
                placeholder="Search title, company..."
                value={filters.search}
                onChange={handleChange}
                style={{ ...inputStyle, flex: 2, minWidth: '250px' }}
            />

            <select name="location" value={filters.location} onChange={handleChange} style={inputStyle}>
                <option value="">All Locations</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Gurgaon">Gurgaon</option>
                <option value="Remote">Remote</option>
            </select>

            <select name="mode" value={filters.mode} onChange={handleChange} style={inputStyle}>
                <option value="">All Modes</option>
                <option value="Onsite">Onsite</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
            </select>

            <select name="experience" value={filters.experience} onChange={handleChange} style={inputStyle}>
                <option value="">All Experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0-1 Years">0-1 Years</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5+ Years</option>
            </select>

            <select name="status" value={filters.status} onChange={handleChange} style={inputStyle}>
                <option value="">All Statuses</option>
                <option value="Not Applied">Not Applied</option>
                <option value="Applied">Applied</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
            </select>

            <select name="sort" value={filters.sort} onChange={handleChange} style={inputStyle}>
                <option value="Latest">Latest</option>
                <option value="Match Score">Match Score</option>
                <option value="Oldest">Oldest</option>
            </select>
        </div>
    );
};

export default FilterBar;
