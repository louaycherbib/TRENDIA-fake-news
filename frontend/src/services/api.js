const API_URL = 'http://localhost:8000/api';

export const analyzeText = async (text) => {
    try {
        const response = await fetch(`${API_URL}/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        return await response.json();
    } catch (error) {
        console.error('Error analyzing text:', error);
        throw error;
    }
};

// Get model status
export const getModelStatus = async () => {
    try {
        const response = await fetch(`${API_URL}/models/status`);
        if (!response.ok) {
            throw new Error('Failed to fetch model status');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching model status:', error);
        throw error;
    }
};

// Mock function for narrative data
export const getNarratives = async () => {
    // In a real app, this would fetch from GET /api/narratives
    return [
        { id: 1, title: "HealthyAI Token Launch", risk: 12, status: "active", posts: 245, last_active: "2m ago" },
        { id: 2, title: "ScamCoin Alert", risk: 94, status: "critical", posts: 1205, last_active: "Just now" },
    ];
};
