export const generateTrackingId = () => {
    return `TN-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
};
