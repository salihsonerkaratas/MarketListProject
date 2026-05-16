export type UrgencyLevel = 'high' | 'medium' | 'low';

export interface ShoppingItem {
  id: string;
  name: string;
  quantity?: string;
  category?: string;
  urgency: UrgencyLevel;
  isPurchased: boolean;
  createdAt: number;
}
