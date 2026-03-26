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

  const json = await response.json().catch(() => (null))
  
  if (json && typeof json === 'object' && json.success === true) {
    if ('data' in json) return json.data as T
    return json as T
  }
  
  return (json || {}) as T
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
    const res = await request<any[]>("/campaigns")
    return (res || []).map(mapCampaign)
  },

  async getMyCampaigns(): Promise<Campaign[]> {
    const res = await request<any[]>("/campaigns/my/campaigns")
    return (res || []).map(mapCampaign)
  },

  async create(data: {
    title: string
    description: string
    objective: string
    startDate: string
    endDate: string
    budget: number
  }): Promise<Campaign> {
    const res = await request<any>("/campaigns", {
      method: "POST",
      body: JSON.stringify(data),
    })
    return mapCampaign(res)
  },

  async update(id: number, data: Partial<Campaign>): Promise<Campaign> {
    const res = await request<any>(`/campaigns/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
    return mapCampaign(res)
  },

  async delete(id: number): Promise<void> {
    return request(`/campaigns/${id}`, {
      method: "DELETE",
    })
  },
}

function mapCampaign(c: any): Campaign {
  if (!c) return c;
  return {
    id: c.Campaign_ID || c.id || c.campaignId,
    title: c.Title || c.title,
    description: c.Description || c.description,
    objective: c.Objective || c.objective,
    startDate: c.Start_Date || c.startDate,
    endDate: c.End_Date || c.endDate,
    budget: Number(c.Budget || c.budget || 0),
    status: c.Status || c.status,
    ngoId: c.NGO_ID || c.ngoId,
    ngoName: c.ngo_name || c.ngoName,
  }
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
    const res = await request<any[]>("/collaborations/ngo")
    return (res || []).map(mapCollaboration)
  },

  async getByInfluencer(): Promise<Collaboration[]> {
    const res = await request<any[]>("/collaborations/my")
    return (res || []).map(mapCollaboration)
  },

  async apply(data: {
    campaignId: number
    role: string
    compensationType: "paid" | "volunteer"
  }): Promise<Collaboration> {
    const res = await request<any>("/collaborations", {
      method: "POST",
      body: JSON.stringify(data),
    })
    return mapCollaboration(res)
  },

  async updateStatus(id: number, status: "accepted" | "rejected"): Promise<Collaboration> {
    const res = await request<any>(`/collaborations/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
    return mapCollaboration(res)
  },
}

function mapCollaboration(c: any): Collaboration {
  if (!c) return c;
  return {
    id: c.Collaboration_ID || c.id || c.collaborationId,
    campaignId: c.Campaign_ID || c.campaignId,
    ngoId: c.NGO_ID || c.ngoId,
    influencerId: c.INFLUENCER_ID || c.influencerId,
    role: c.Role || c.role,
    compensationType: c.Compensation_Type || c.compensationType,
    status: c.Status || c.status,
    campaign: c.campaign_title ? { id: c.Campaign_ID || 0, title: c.campaign_title } as Campaign : c.campaign,
    influencer: c.influencer_name ? {
      id: c.INFLUENCER_ID || 0,
      name: c.influencer_name,
      niche: c.Niche || "",
      platformType: c.Platform_Type || ""
    } : c.influencer
  } as Collaboration;
}

export interface Content {
  id: number
  collaborationId: number
  contentType: "image" | "video" | "story" | "reel" | "blog" | "tweet"
  contentUrl: string
  status: "pending" | "approved" | "rejected"
  collaboration?: Collaboration
}

export const contentApi = {
  async getByNgo(): Promise<Content[]> {
    const res = await request<any[]>("/content/ngo")
    return (res || []).map(mapContent)
  },

  async getByInfluencer(): Promise<Content[]> {
    const res = await request<any[]>("/content/my")
    return (res || []).map(mapContent)
  },

  async submit(data: {
    collaborationId: number
    contentType: string
    contentUrl: string
  }): Promise<Content> {
    const res = await request<any>("/content", {
      method: "POST",
      body: JSON.stringify(data),
    })
    return mapContent(res)
  },

  async updateStatus(id: number, status: "approved" | "rejected"): Promise<Content> {
    const res = await request<any>(`/content/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    })
    return mapContent(res)
  },
}

function mapContent(c: any): Content {
  if (!c) return c;
  return {
    id: c.Content_ID || c.id || c.contentId,
    collaborationId: c.Collaboration_ID || c.collaborationId,
    contentType: c.Content_Type || c.contentType,
    contentUrl: c.Content_URL || c.contentUrl,
    status: c.Status || c.status,
    collaboration: c.campaign_title ? {
      id: c.Collaboration_ID || 0,
      campaignId: c.Campaign_ID || 0,
      influencerId: c.INFLUENCER_ID || 0,
      campaign: { id: c.Campaign_ID || 0, title: c.campaign_title } as Campaign,
      influencer: { id: c.INFLUENCER_ID || 0, name: c.influencer_name || '' }
    } as Collaboration : c.collaboration
  } as Content;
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
    try {
      const res = await request<any>(`/reports/${campaignId}`)
      return res ? [mapReport(res)] : []
    } catch (err: any) {
      if (err.message?.toLowerCase().includes("not found")) {
        return []
      }
      throw err
    }
  },

  async create(data: {
    campaignId: number
    reach: number
    clicks: number
    donations: number
    awarenessScore: number
  }): Promise<Report> {
    const res = await request<any>("/reports", {
      method: "POST",
      body: JSON.stringify(data),
    })
    return mapReport(res)
  },
}

function mapReport(r: any): Report {
  if (!r) return r;
  return {
    id: r.Report_ID || r.id || r.reportId,
    campaignId: r.Campaign_ID || r.campaignId,
    reach: r.Reach || r.reach,
    clicks: r.Clicks || r.clicks,
    donations: Number(r.Donations_Generated || r.donations || 0),
    awarenessScore: Number(r.Awareness_Score || r.awarenessScore || 0),
    createdAt: r.Created_At || r.createdAt,
    campaign: r.campaign_title ? { id: r.Campaign_ID || 0, title: r.campaign_title } as Campaign : r.campaign
  } as Report;
}