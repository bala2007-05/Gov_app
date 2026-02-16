export const DEPARTMENT_MAPPING = {
    fire: { department: 'Fire & Rescue', severity: 'Critical', priorityScore: 5 },
    accident: { department: 'Emergency Services', severity: 'Critical', priorityScore: 5 },
    flood: { department: 'Disaster Management', severity: 'High', priorityScore: 4 },
    drainage: { department: 'Drainage & Sewerage', severity: 'High', priorityScore: 4 },
    water: { department: 'Water Supply', severity: 'Medium', priorityScore: 3 },
    road: { department: 'Roads & PWD', severity: 'Medium', priorityScore: 3 },
    pothole: { department: 'Roads & PWD', severity: 'Medium', priorityScore: 3 },
    garbage: { department: 'Sanitation', severity: 'Low', priorityScore: 2 },
    sanitation: { department: 'Sanitation', severity: 'Low', priorityScore: 2 },
    light: { department: 'Electrical', severity: 'Low', priorityScore: 2 },
    park: { department: 'Parks & Recreation', severity: 'General', priorityScore: 1 },
    animal: { department: 'Animal Control', severity: 'Medium', priorityScore: 3 },
    traffic: { department: 'Traffic Police', severity: 'Medium', priorityScore: 3 },
    health: { department: 'Public Health', severity: 'High', priorityScore: 4 },
    mosquito: { department: 'Public Health', severity: 'Medium', priorityScore: 3 },
    building: { department: 'Town Planning', severity: 'Low', priorityScore: 2 },
    encroachment: { department: 'Town Planning', severity: 'High', priorityScore: 4 },
};

export const detectDepartment = (text) => {
    if (!text) return { department: 'General Grievance', severity: 'Low', priorityScore: 1, sla: '7 Days' };

    const lowerText = text.toLowerCase();

    for (const [key, value] of Object.entries(DEPARTMENT_MAPPING)) {
        if (lowerText.includes(key)) {
            // Calculate SLA based on severity
            let sla = '7 Days';
            if (value.severity === 'Critical') sla = '24 Hours';
            else if (value.severity === 'High') sla = '3 Days';
            else if (value.severity === 'Medium') sla = '5 Days';

            return { ...value, sla };
        }
    }

    return { department: 'General Grievance', severity: 'Low', priorityScore: 1, sla: '7 Days' };
};
