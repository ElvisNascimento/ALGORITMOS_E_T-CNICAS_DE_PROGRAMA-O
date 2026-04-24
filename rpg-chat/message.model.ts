export type Role = 'MASTER' | 'PLAYER';

export interface Message {
  sender: string;
  content: string;
  role: Role;
  timestamp: Date;
  campaignId: string;
  sessionId: string;
}
