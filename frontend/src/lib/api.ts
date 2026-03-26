import { useAuthStore } from "@/store/auth"

const API_BASE = "http://localhost:8000/api"

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = useAuthStore.getState().token
  
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  if (token) {
    ;(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    if (response.status === 401) {
      useAuthStore.getState().logout()
      throw new Error("Unauthorized")
    }
    const error = await response.json().catch(() => ({}))
    throw new Error(error.message || `Request failed with status ${response.status}`)
  }

  if (response.status === 204) {
    return {} as T
  }

  return response.json()
}

export const authApi = {
  async ngoRegister(data: {
    name: string
    email: string
    password: string
    mission: string
    causeArea: string
  }) {
    return request("/ngo/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async ngoLogin(email: string, password: string) {
    return request<{ token: string; user: unknown }>("/ngo/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  },

  async influencerRegister(data: {
    name: string
    email: string
    password: string
    niche: string
    platformType: string
  }) {
    return request("/influencer/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async influencerLogin(email: string, password: string) {
    return request<{ token: string; user: unknown }>("/influencer/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
  },
}

export interface Campaign {
  id: number
  title: string
  description: string
  objective: string
  startDate: string
  endDate: string
  budget: number
  status: string
  ngoId: number
  ngoName?: string
}

export const campaignApi = {
  async getAll(): Promise<Campaign[]> {
    return request("/campaigns")
  },

  async create(data: {
    title: string
    description: string
    objective: string
    startDate: string
    endDate: string
    budget: number
  }): Promise<Campaign> {
    return request("/campaigns", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async update(id: number, data: Partial<Campaign>): Promise<Campaign> {
    return request(`/campaigns/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  async delete(id: number): Promise<void> {
    return request(`/campaigns/${id}`, {
      method: "DELETE",
    })
  },
}

export interface Collaboration {
  id: number
  campaignId: number
  ngoId: number
  influencerId: number
  role: string
  compensationType: "paid" | "volunteer"
  status: "pending" | "accepted" | "rejected"
  campaign?: Campaign
  influencer?: {
    id: number
    name: string
    niche: string
    platformType: string
  }
}

export const collaborationApi = {
  async getByNgo(): Promise<Collaboration[]> {
    return request("/collaborations/ngo")
  },

  async getByInfluencer(): Promise<Collaboration[]> {
    return request("/collaborations/influencer")
  },

  async apply(data: {
    campaignId: number
    role: string
    compensationType: "paid" | "volunteer"
  }): Promise<Collaboration> {
    return request("/collaborations", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async updateStatus(id: number, status: "accepted" | "rejected"): Promise<Collaboration> {
    return request(`/collaborations/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
  },
}

export interface Content {
  id: number
  collaborationId: number
  contentType: "image" | "video" | "story" | "reel" | "blog" | "tweet"
  contentUrl: string
  status: "pending" | "approved" | "rejected"
}

export const contentApi = {
  async getByNgo(): Promise<Content[]> {
    return request("/content/ngo")
  },

  async getByInfluencer(): Promise<Content[]> {
    return request("/content/influencer")
  },

  async submit(data: {
    collaborationId: number
    contentType: string
    contentUrl: string
  }): Promise<Content> {
    return request("/content", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  async updateStatus(id: number, status: "approved" | "rejected"): Promise<Content> {
    return request(`/content/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
  },
}

export interface Report {
  id: number
  campaignId: number
  reach: number
  clicks: number
  donations: number
  awarenessScore: number
  createdAt: string
  campaign?: Campaign
}

export const reportApi = {
  async getByCampaign(campaignId: number): Promise<Report[]> {
    return request(`/reports/campaign/${campaignId}`)
  },

  async create(data: {
    campaignId: number
    reach: number
    clicks: number
    donations: number
    awarenessScore: number
  }): Promise<Report> {
    return request("/reports", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },
}