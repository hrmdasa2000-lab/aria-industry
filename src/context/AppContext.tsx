import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_ACCOUNTS,
  INITIAL_CONVERSATIONS,
  INITIAL_DOCUMENTS,
  INITIAL_EMPLOYEES,
  INITIAL_NOTIFICATIONS,
} from '../data/demoData';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  AssistantId,
  Conversation,
  DemoAccount,
  DepartmentId,
  EmployeeRecord,
  Language,
  NavRoute,
  NotificationItem,
  NotificationPreferences,
  SampleDocument,
  Theme,
  UserRole,
} from '../types';

const STORAGE_KEYS = {
  lang: 'aria_demo_lang',
  theme: 'aria_demo_theme',
  compact: 'aria_demo_compact',
  role: 'aria_demo_role',
  displayName: 'aria_demo_display_name',
  conversations: 'aria_demo_conversations',
  documents: 'aria_demo_documents',
  employees: 'aria_demo_employees',
  notifications: 'aria_demo_notifications',
  notifPrefs: 'aria_demo_notif_prefs',
};

const DEFAULT_PREFS: NotificationPreferences = {
  policyUpdates: true,
  documentChanges: true,
  reportAlerts: true,
  maintenanceNotices: true,
  desktopBanner: false,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function parseHashRoute(): NavRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  const valid: NavRoute[] = [
    'dashboard',
    'assistant',
    'departments',
    'documents',
    'users',
    'analytics',
    'notifications',
    'settings',
  ];
  return (valid.includes(hash as NavRoute) ? hash : 'dashboard') as NavRoute;
}

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  compactMode: boolean;
  setCompactMode: (v: boolean) => void;
  t: (typeof TRANSLATIONS)['en'] | (typeof TRANSLATIONS)['fa'];
  currentUser: DemoAccount | null;
  customDisplayName: string;
  setCustomDisplayName: (name: string) => void;
  loginWithAccount: (role: UserRole) => void;
  loginWithCredentials: (email: string, password: string) => boolean;
  logout: () => void;
  route: NavRoute;
  navigate: (r: NavRoute) => void;
  conversations: Conversation[];
  setConversations: React.Dispatch<React.SetStateAction<Conversation[]>>;
  activeConvId: string;
  setActiveConvId: (id: string) => void;
  startAssistantWithPrompt: (opts: {
    prompt?: string;
    assistantId?: AssistantId;
    department?: DepartmentId;
    docId?: string;
  }) => void;
  documents: SampleDocument[];
  addDocument: (doc: SampleDocument) => void;
  previewDocId: string | null;
  setPreviewDocId: (id: string | null) => void;
  employees: EmployeeRecord[];
  setEmployees: React.Dispatch<React.SetStateAction<EmployeeRecord[]>>;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  notifPrefs: NotificationPreferences;
  setNotifPrefs: React.Dispatch<React.SetStateAction<NotificationPreferences>>;
  pendingAssistantDraft: { prompt: string; assistantId: AssistantId; department: DepartmentId } | null;
  clearPendingDraft: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'fa' ? 'fa' : 'en';
  });
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [compactMode, setCompactModeState] = useState<boolean>(
    () => localStorage.getItem(STORAGE_KEYS.compact) === '1'
  );
  const [currentUser, setCurrentUser] = useState<DemoAccount | null>(() => {
    const savedRole = localStorage.getItem(STORAGE_KEYS.role) as UserRole | null;
    return savedRole ? DEMO_ACCOUNTS.find((a) => a.role === savedRole) || null : null;
  });
  const [customDisplayName, setCustomDisplayNameState] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.displayName) || ''
  );
  const [route, setRoute] = useState<NavRoute>(() => parseHashRoute());
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    readJson(STORAGE_KEYS.conversations, INITIAL_CONVERSATIONS)
  );
  const [activeConvId, setActiveConvId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [documents, setDocuments] = useState<SampleDocument[]>(() =>
    readJson(STORAGE_KEYS.documents, INITIAL_DOCUMENTS)
  );
  const [previewDocId, setPreviewDocId] = useState<string | null>(null);
  const [employees, setEmployees] = useState<EmployeeRecord[]>(() =>
    readJson(STORAGE_KEYS.employees, INITIAL_EMPLOYEES)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    readJson(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );
  const [notifPrefs, setNotifPrefs] = useState<NotificationPreferences>(() =>
    readJson(STORAGE_KEYS.notifPrefs, DEFAULT_PREFS)
  );
  const [pendingAssistantDraft, setPendingAssistantDraft] = useState<{
    prompt: string;
    assistantId: AssistantId;
    department: DepartmentId;
  } | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    localStorage.setItem(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compact, compactMode ? '1' : '0');
  }, [compactMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.conversations, JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.documents, JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.employees, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notifPrefs, JSON.stringify(notifPrefs));
  }, [notifPrefs]);

  useEffect(() => {
    const onHash = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (r: NavRoute) => {
    setRoute(r);
    window.location.hash = `#/${r}`;
  };

  const setLang = (l: Language) => setLangState(l);
  const setTheme = (th: Theme) => setThemeState(th);
  const setCompactMode = (v: boolean) => setCompactModeState(v);

  const setCustomDisplayName = (name: string) => {
    setCustomDisplayNameState(name);
    localStorage.setItem(STORAGE_KEYS.displayName, name);
  };

  const loginWithAccount = (role: UserRole) => {
    const acc = DEMO_ACCOUNTS.find((a) => a.role === role) || DEMO_ACCOUNTS[0];
    setCurrentUser(acc);
    localStorage.setItem(STORAGE_KEYS.role, acc.role);
    navigate('dashboard');
  };

  const loginWithCredentials = (email: string, password: string): boolean => {
    const acc = DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password
    );
    if (!acc) return false;
    setCurrentUser(acc);
    localStorage.setItem(STORAGE_KEYS.role, acc.role);
    navigate('dashboard');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(STORAGE_KEYS.role);
  };

  const addDocument = (doc: SampleDocument) => {
    setDocuments((prev) => [doc, ...prev]);
  };

  const startAssistantWithPrompt = (opts: {
    prompt?: string;
    assistantId?: AssistantId;
    department?: DepartmentId;
  }) => {
    setPendingAssistantDraft({
      prompt: opts.prompt || '',
      assistantId: opts.assistantId || 'general',
      department: opts.department || 'management',
    });
    navigate('assistant');
  };

  const clearPendingDraft = () => setPendingAssistantDraft(null);

  const resetDemoData = () => {
    setConversations(INITIAL_CONVERSATIONS);
    setActiveConvId(INITIAL_CONVERSATIONS[0].id);
    setDocuments(INITIAL_DOCUMENTS);
    setEmployees(INITIAL_EMPLOYEES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setNotifPrefs(DEFAULT_PREFS);
    setCustomDisplayName('');
    setCompactMode(false);
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        theme,
        setTheme,
        compactMode,
        setCompactMode,
        t: TRANSLATIONS[lang],
        currentUser,
        customDisplayName,
        setCustomDisplayName,
        loginWithAccount,
        loginWithCredentials,
        logout,
        route,
        navigate,
        conversations,
        setConversations,
        activeConvId,
        setActiveConvId,
        startAssistantWithPrompt,
        documents,
        addDocument,
        previewDocId,
        setPreviewDocId,
        employees,
        setEmployees,
        notifications,
        setNotifications,
        notifPrefs,
        setNotifPrefs,
        pendingAssistantDraft,
        clearPendingDraft,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
