import React, { createContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [language, setLanguage] = useState('en');
    const [stats, setStats] = useState({ filed: 12, active: 3, resolved: 9 });
    const [liveFeed, setLiveFeed] = useState([
        { id: 1, text: "Drainage overflow reported in Anna Nagar", time: "2m ago", severity: "High" },
        { id: 2, text: "Street light failure in T. Nagar", time: "15m ago", severity: "Low" },
        { id: 3, text: "Garbage pileup near Central Station", time: "42m ago", severity: "Medium" }
    ]);
    const [mapMarkers, setMapMarkers] = useState([
        { id: 1, lat: 13.0827, lng: 80.2707, title: "Chennai", desc: "High Risk", severity: "High" },
        { id: 2, lat: 11.0168, lng: 76.9558, title: "Coimbatore", desc: "Medium Risk", severity: "Medium" },
        { id: 3, lat: 9.9252, lng: 78.1198, title: "Madurai", desc: "Low Risk", severity: "Low" }
    ]);

    // Live Data Simulation
    useEffect(() => {
        const interval = setInterval(() => {
            // Randomly update stats subtly
            if (Math.random() > 0.7) {
                setStats(prev => ({ ...prev, filed: prev.filed + 1, active: prev.active + 1 }));

                // Add fake feed item
                const depts = ["Water", "Roads", "Traffic", "Health"];
                const locs = ["Adyar", "Velachery", "Egmore", "Guindy"];
                const sevs = ["Low", "Medium", "High"];

                const newFeedItem = {
                    id: Date.now(),
                    text: `${depts[Math.floor(Math.random() * depts.length)]} issue detected in ${locs[Math.floor(Math.random() * locs.length)]}`,
                    time: "Just now",
                    severity: sevs[Math.floor(Math.random() * sevs.length)]
                };

                setLiveFeed(prev => [newFeedItem, ...prev.slice(0, 4)]); // Keep last 5
            }
        }, 8000); // Every 8 seconds

        return () => clearInterval(interval);
    }, []);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ta' : 'en');
    };

    const addComplaint = (complaint) => {
        // Update stats
        setStats(prev => ({ ...prev, filed: prev.filed + 1, active: prev.active + 1 }));

        // Add to feed
        const newFeedItem = {
            id: Date.now(),
            text: `${complaint.department} issue reported`,
            time: "Just now",
            severity: complaint.severity
        };
        setLiveFeed(prev => [newFeedItem, ...prev]);

        // Add to map
        if (complaint.location) {
            setMapMarkers(prev => [
                ...prev,
                {
                    id: Date.now(),
                    lat: complaint.location.latitude,
                    lng: complaint.location.longitude,
                    title: "New Report",
                    desc: complaint.department,
                    severity: complaint.severity
                }
            ]);
        }
    };

    return (
        <AppContext.Provider value={{
            language,
            setLanguage,
            toggleLanguage,
            stats,
            liveFeed,
            mapMarkers,
            addComplaint
        }}>
            {children}
        </AppContext.Provider>
    );
};
