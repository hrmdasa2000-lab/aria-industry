export type Language = 'en' | 'fa';
export type Theme = 'light' | 'dark';
export type UserRole = 'admin' | 'manager' | 'employee';

export type NavRoute =
  | 'dashboard'
  | 'assistant'
  | 'departments'
  | 'documents'
  | 'users'
  | 'analytics'
  | 'notifications'
  | 'settings';

export type DepartmentId =
  | 'management'
  | 'hr'
  | 'sales'
  | 'finance'
  | 'tech_support'
  | 'warehouse'
  | 'it'
  | 'procurement';

export type AssistantId = 'general' | 'hr' | 'sales' | 'finance' | 'it' | 'warehouse' | 'procurement';

export interface LocalizedText {
  en: string;
  fa: string;
}

export interface DemoAccount {
  id: string;
  role: UserRole;
  email: string;
  password: string;
  name: LocalizedText;
  title: LocalizedText;
  department: DepartmentId;
  avatarInitials: string;
  accentColor: string;
}

export interface EmployeeRecord {
  id: string;
  name: LocalizedText;
  email: string;
  department: DepartmentId;
  role: UserRole;
  title: LocalizedText;
  status: 'active' | 'inactive';
  lastActive: LocalizedText;
  aiRequests: number;
  joinedDate: string;
  location: LocalizedText;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  feedback?: 'up' | 'down' | null;
  referencedDocIds?: string[];
  assistantId?: AssistantId;
}

export interface Conversation {
  id: string;
  title: LocalizedText;
  assistantId: AssistantId;
  department: DepartmentId;
  updatedAt: string;
  ownerRole: UserRole;
  messages: ChatMessage[];
}

export interface DepartmentAssistantConfig {
  id: Exclude<AssistantId, 'general'>;
  department: DepartmentId;
  accent: string;
  name: LocalizedText;
  shortRole: LocalizedText;
  description: LocalizedText;
  capabilities: { en: string[]; fa: string[] };
  suggestedQuestions: { en: string[]; fa: string[] };
  exampleConversation: {
    user: LocalizedText;
    assistant: LocalizedText;
    docId?: string;
  };
}

export type DocumentType = 'policy' | 'report' | 'manual' | 'procedure' | 'handbook';

export interface SampleDocument {
  id: string;
  title: LocalizedText;
  department: DepartmentId;
  type: DocumentType;
  accessLevel: 'all' | 'manager' | 'admin';
  updatedAt: string;
  version: string;
  author: LocalizedText;
  summary: LocalizedText;
  sections: {
    heading: LocalizedText;
    body: LocalizedText;
  }[];
  keywords: string[];
}

export interface NotificationItem {
  id: string;
  title: LocalizedText;
  message: LocalizedText;
  category: 'policy' | 'document' | 'report' | 'system' | 'procurement';
  timestamp: LocalizedText;
  read: boolean;
  targetRoute: NavRoute;
  targetDocId?: string;
}

export interface NotificationPreferences {
  policyUpdates: boolean;
  documentChanges: boolean;
  reportAlerts: boolean;
  maintenanceNotices: boolean;
  desktopBanner: boolean;
}
