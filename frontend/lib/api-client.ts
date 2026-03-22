// API client for the NGO Platform
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export interface ApiError {
  status: number;
  message: string;
  code?: string;
}

async function handleResponse(response: Response) {
  if (!response.ok) {
    const error: ApiError = {
      status: response.status,
      message: `HTTP ${response.status}`,
    };
    try {
      const data = await response.json();
      error.message = data.message || error.message;
      error.code = data.code;
    } catch {
      // Response was not JSON
    }
    throw error;
  }
  return response.json();
}

export const apiClient = {
  // Authentication endpoints
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(response);
  },

  register: async (userData: {
    email: string;
    password: string;
    name: string;
    role: 'ngo' | 'influencer';
  }) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  // NGO endpoints
  getNGODashboard: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/ngos/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  createCampaign: async (token: string, campaignData: any) => {
    const response = await fetch(`${API_BASE_URL}/campaigns`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(campaignData),
    });
    return handleResponse(response);
  },

  getCampaigns: async (token: string, filters?: any) => {
    const params = new URLSearchParams(filters || {});
    const response = await fetch(`${API_BASE_URL}/campaigns?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  getCampaign: async (token: string, campaignId: string) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${campaignId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  updateCampaign: async (token: string, campaignId: string, data: any) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${campaignId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse(response);
  },

  // Influencer endpoints
  getInfluencerDashboard: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/influencers/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  applyForCampaign: async (token: string, campaignId: string, applicationData: any) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${campaignId}/apply`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(applicationData),
    });
    return handleResponse(response);
  },

  // Collaboration endpoints
  getCollaborations: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/collaborations`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  submitContent: async (token: string, collaborationId: string, contentData: any) => {
    const response = await fetch(`${API_BASE_URL}/collaborations/${collaborationId}/content`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(contentData),
    });
    return handleResponse(response);
  },

  // Impact report endpoints
  getImpactReport: async (token: string, campaignId: string) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${campaignId}/impact`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return handleResponse(response);
  },

  generateReport: async (token: string, campaignId: string, reportData: any) => {
    const response = await fetch(`${API_BASE_URL}/campaigns/${campaignId}/impact`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(reportData),
    });
    return handleResponse(response);
  },
};
