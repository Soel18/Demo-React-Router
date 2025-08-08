export enum Plan {
  BASIC = 'basic',
  PRO = 'pro',
  PREMIUM = 'premium',
  ENTERPRISE = 'enterprise'
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  memberSince: Date;
  currentPlan: Plan;
}

export interface Message {
  id: string;
  clientId: string;
  content: string;
  createdAt: Date;
  sender: 'client' | 'agent';
  like: 'liked' | 'disliked' | 'neutral';
} 