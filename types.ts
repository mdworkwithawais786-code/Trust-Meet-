export type ScreenName = 'ONBOARDING' | 'LOGIN' | 'PROFILE_CREATION' | 'VERIFICATION' | 'HOME' | 'CHAT' | 'NOTIFICATIONS' | 'PROFILE' | 'SETTINGS' | 'SAFETY' | 'VIDEO_CALL' | 'PAYWALL' | 'PAYMENT_PENDING';

export interface User {
  id: string;
  name: string;
  age: number;
  bio: string;
  avatar: string;
  images: string[];
  distance: string;
  verified: boolean;
  interests: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isSystem?: boolean;
}

export interface Match extends User {
  lastMessage?: string;
  unreadCount?: number;
}

export interface Notification {
  id: string;
  type: 'MATCH' | 'MESSAGE' | 'SYSTEM' | 'LIKE';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface AppState {
    isPremium: boolean;
    paymentStatus: 'NONE' | 'PENDING' | 'APPROVED';
    messagedUserIds: string[]; 
    contactedCount: number;
}
