import React, { createContext, useState, useEffect } from 'react';

export const ComplaintContext = createContext();

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([
        {
            id: 'TN-2024-1234',
            department: 'Drainage & Sewerage',
            severity: 'High',
            status: 'Submitted',
            createdAt: new Date().toISOString(),
            description: 'Drainage overflow near bus stop',
            location: { latitude: 13.0827, longitude: 80.2707 }
        },
        {
            id: 'TN-2024-5678',
            department: 'Electrical',
            severity: 'Medium',
            status: 'In Progress',
            createdAt: new Date(Date.now() - 86400000).toISOString(),
            description: 'Street light not working',
            location: { latitude: 13.0427, longitude: 80.1707 }
        }
    ]);

    const [stats, setStats] = useState({ filed: 2, active: 2, resolved: 0 });

    useEffect(() => {
        // Recalculate stats whenever complaints change
        const filed = complaints.length;
        const active = complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
        const resolved = complaints.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;
        setStats({ filed, active, resolved });
    }, [complaints]);

    const addComplaint = (newComplaint) => {
        setComplaints(prev => [newComplaint, ...prev]);
    };

    const getComplaintById = (id) => {
        return complaints.find(c => c.id === id);
    };

    const getLiveFeed = () => {
        return complaints.slice(0, 5); // Return recent 5
    };

    return (
        <ComplaintContext.Provider value={{
            complaints,
            addComplaint,
            getComplaintById,
            getLiveFeed,
            stats
        }}>
            {children}
        </ComplaintContext.Provider>
    );
};
