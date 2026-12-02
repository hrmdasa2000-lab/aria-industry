import React, { useEffect, useMemo, useState } from 'react';
import {
  Bot,
  Check,
  Copy,
  FileText,
  MessageSquarePlus,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ChatMessage, Conversation, DepartmentId } from '../types';
import { generateDemoResponse } from '../utils/demoAiEngine';

const ALL_DEPARTMENTS: DepartmentId[] = [
  'management',
  'hr',
  'sales',
  'finance',
  'tech_support',
  'warehouse',
  'it',
  'procurement',
];

export const AssistantPage: React.FC = () => {
  const {
    lang,
    t,
    currentUser,
    conversations,
    setConversations,
    activeConvId,
    setActiveConvId,
    documents,
    setPreviewDocId,
    navigate,
    pendingAssistantDraft,
    clearPendingDraft,
  } = useApp();

  const [convSearch, setConvSearch] = useState('');
  const [input, setInput] = useState('');
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [contextDept, setContextDept] = useState<DepartmentId>(currentUser?.department || 'management');

  const activeConv = useMemo(
    () => conversations.find((c) => c.id === activeConvId) || conversations[0] || null,
    [conversations, activeConvId]
  );

  useEffect(() => {
    if (activeConv) setContextDept(activeConv.department);
  }, [activeConv?.id]);

  useEffect(() => {
    if (!pendingAssistantDraft) return;
    const newId = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: {
        en: pendingAssistantDraft.prompt ? pendingAssistantDraft.prompt.slice(0, 38) : 'New Enterprise Inquiry',
        fa: pendingAssistantDraft.prompt ? pendingAssistantDraft.prompt.slice(0, 38) : 'گفتگوی جدید سازمانی',
      },
      assistantId: pendingAssistantDraft.assistantId,
      department: pendingAssistantDraft.department,
      updatedAt: 'Now',
      ownerRole: currentUser?.role || 'employee',
      messages: [],
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConvId(newId);
    setContextDept(pendingAssistantDraft.department);
    if (pendingAssistantDraft.prompt) {
      setInput(pendingAssistantDraft.prompt);
    }
    clearPendingDraft();
  }, [pendingAssistantDraft]);

  const filteredConversations = useMemo(() => {
    const q = convSearch.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.title[lang].toLowerCase().includes(q) ||
        c.messages.some((m) => m.text.toLowerCase().includes(q))
    );
  }, [conversations, convSearch, lang]);

  const createNewConversation = () => {
    const id = `conv-${Date.now()}`;
    const next: Conversation = {
      id,
      title: { en: 'New Conversation', fa: 'گفتگوی جدید' },
      assistantId: 'general',
      department: contextDept,
      updatedAt: 'Now',
      ownerRole: currentUser?.role || 'employee',
      messages: [],
    };
    setConversations((prev) => [next, ...prev]);
    setActiveConvId(id);
  };

  const sendMessage = (customPrompt?: string) => {
    const text = (customPrompt ?? input).trim();
    if (!text) return;

    let targetId = activeConv?.id;
    if (!targetId) {
      targetId = `conv-${Date.now()}`;
      const created: Conversation = {
        id: targetId,
        title: { en: text.slice(0, 40), fa: text.slice(0, 40) },
        assistantId: 'general',
        department: contextDept,
        updatedAt: 'Now',
        ownerRole: currentUser?.role || 'employee',
        messages: [],
      };
      setConversations((prev) => [created, ...prev]);
      setActiveConvId(targetId);
    }

    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: nowStr,
    };

    const reply = generateDemoResponse(text, lang, activeConv?.assistantId || 'general', contextDept, documents);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      timestamp: nowStr,
      referencedDocIds: reply.referencedDocIds,
      feedback: null,
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== targetId) return c;
        const isFirst = c.messages.length === 0;
        return {
          ...c,
          department: contextDept,
          updatedAt: nowStr,
          title: isFirst ? { en: text.slice(0, 40), fa: text.slice(0, 40) } : c.title,
          messages: [...c.messages, userMsg, botMsg],
        };
      })
    );
    if (!customPrompt) setInput('');
  };

  const regenerateMessage = (msgIndex: number) => {
    if (!activeConv) return;
    const prevUser = [...activeConv.messages.slice(0, msgIndex)].reverse().find((m) => m.sender === 'user');
    if (!prevUser) return;
    const reply = generateDemoResponse(prevUser.text, lang, activeConv.assistantId, contextDept, documents, msgIndex + 1);
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeConv.id) return c;
        return {
          ...c,
          messages: c.messages.map((m, idx) =>
            idx === msgIndex ? { ...m, text: reply.text, referencedDocIds: reply.referencedDocIds } : m
          ),
        };
      })
    );
  };

  const setFeedback = (msgId: string, fb: 'up' | 'down') => {
    if (!activeConv) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id !== activeConv.id
          ? c
          : {
              ...c,
              messages: c.messages.map((m) =>
                m.id === msgId ? { ...m, feedback: m.feedback === fb ? null : fb } : m
              ),
            }
      )
    );
  };

  const clearCurrentChat = () => {
    if (!activeConv) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, messages: [] } : c))
    );
  };

  const handleCopy = (msgId: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedMsgId(msgId);
    setTimeout(() => setCopiedMsgId(null), 1500);
  };

  const suggestedQuestions =
    lang === 'fa'
      ? [
          'سقف انتقال مرخصی استحقاقی چقدر است؟',
          'خلاصه گزارش فروش فصل سوم را بگو',
          'فرآیند تایید خرید سطح ۲ و استعلام قیمت چیست؟',
          'وضعیت موجودی نمونه آب‌بند AX-400 در انبار چطور است؟',
        ]
      : [
          'What is the annual leave carry-over limit?',
          'Summarize our Q3 sales performance report',
          'Explain Tier-2 procurement RFQ rules',
          'What is the Priority-1 IT support SLA?',
        ];

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <h1 className="page-title">{t.assistant.title}</h1>
            <span className="badge badge-demo">
              <Sparkles size={12} />
              {t.brand.demoMode}
            </span>
          </div>
          <p className="page-subtitle">{t.assistant.subtitle}</p>
        </div>
      </div>

      <div className="chat-layout">
        {/* Conversation History Sidebar */}
        <div className="card chat-sidebar">
          <button type="button" className="btn btn-primary" style={{ width: '100%', marginBottom: '0.75rem' }} onClick={createNewConversation}>
            <MessageSquarePlus size={16} />
            {t.assistant.newChat}
          </button>

          <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
            <Search size={14} style={{ position: 'absolute', top: '50%', insetInlineStart: '0.75rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="search"
              className="input"
              style={{ paddingInlineStart: '2.1rem', fontSize: '0.82rem' }}
              placeholder={t.assistant.searchChats}
              value={convSearch}
              onChange={(e) => setConvSearch(e.target.value)}
            />
          </div>

          <div style={{ flex: 1, overflowY: 'auto', display: 'grid', gap: '0.4rem', alignContent: 'start' }}>
            {filteredConversations.length === 0 ? (
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', padding: '0.6rem' }}>{t.assistant.noConversations}</p>
            ) : (
              filteredConversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  className={`nav-item ${conv.id === activeConv?.id ? 'active' : ''}`}
                  style={{ padding: '0.6rem 0.75rem', flexDirection: 'column', alignItems: 'flex-start', gap: '0.15rem' }}
                  onClick={() => setActiveConvId(conv.id)}
                >
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, width: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {conv.title[lang]}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    {t.departments[conv.department]} · {conv.updatedAt}
                  </span>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="card chat-main">
          <div
            style={{
              padding: '0.8rem 1.15rem',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                {t.assistant.departmentContext}:
              </span>
              <select
                className="select"
                style={{ width: 'auto', paddingBlock: '0.35rem', fontSize: '0.83rem' }}
                value={contextDept}
                onChange={(e) => setContextDept(e.target.value as DepartmentId)}
              >
                {ALL_DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {t.departments[d]}
                  </option>
                ))}
              </select>
            </div>

            <button type="button" className="btn btn-secondary btn-sm" onClick={clearCurrentChat}>
              <Trash2 size={14} />
              {t.assistant.clearChat}
            </button>
          </div>

          <div className="chat-messages">
            {!activeConv || activeConv.messages.length === 0 ? (
              <div style={{ margin: 'auto', maxWidth: '560px', textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    background: 'var(--grad-soft)',
                    color: 'var(--blue)',
                    display: 'grid',
                    placeItems: 'center',
                    margin: '0 auto 0.9rem',
                  }}
                >
                  <Bot size={26} />
                </div>
                <h3 style={{ fontSize: '1.12rem', fontWeight: 800, marginBottom: '0.4rem' }}>{t.assistant.emptyTitle}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>{t.assistant.emptyDesc}</p>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {suggestedQuestions.map((sq) => (
                    <button
                      key={sq}
                      type="button"
                      className="btn btn-secondary"
                      style={{ justifyContent: 'flex-start', whiteSpace: 'normal', textAlign: 'start' }}
                      onClick={() => sendMessage(sq)}
                    >
                      {sq}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              activeConv.messages.map((msg, idx) => (
                <div key={msg.id} className={`msg-row ${msg.sender}`}>
                  <div
                    className="avatar-circle"
                    style={{
                      background: msg.sender === 'user' ? currentUser?.accentColor || 'var(--blue)' : 'var(--violet)',
                      marginTop: '2px',
                    }}
                  >
                    {msg.sender === 'user' ? currentUser?.avatarInitials || 'U' : <Bot size={16} />}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div className="msg-bubble">{msg.text}</div>

                    {msg.sender === 'assistant' && msg.referencedDocIds && msg.referencedDocIds.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.45rem' }}>
                        {msg.referencedDocIds.map((docId) => {
                          const doc = documents.find((d) => d.id === docId);
                          if (!doc) return null;
                          return (
                            <button
                              key={doc.id}
                              type="button"
                              className="badge badge-cyan"
                              onClick={() => {
                                setPreviewDocId(doc.id);
                                navigate('documents');
                              }}
                            >
                              <FileText size={12} />
                              {doc.title[lang]}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: '0.35rem', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      <span>{msg.timestamp}</span>
                      {msg.sender === 'assistant' && (
                        <>
                          <button type="button" className="btn-ghost" style={{ padding: '0.15rem 0.35rem', borderRadius: 6, fontSize: '0.74rem' }} onClick={() => handleCopy(msg.id, msg.text)}>
                            {copiedMsgId === msg.id ? <Check size={13} color="var(--emerald)" /> : <Copy size={13} />}
                          </button>
                          <button type="button" className="btn-ghost" style={{ padding: '0.15rem 0.35rem', borderRadius: 6 }} onClick={() => regenerateMessage(idx)} title={t.assistant.regenerate}>
                            <RefreshCw size={13} />
                          </button>
                          <button
                            type="button"
                            className="btn-ghost"
                            style={{ padding: '0.15rem 0.35rem', borderRadius: 6, color: msg.feedback === 'up' ? 'var(--emerald)' : undefined }}
                            onClick={() => setFeedback(msg.id, 'up')}
                            title={t.assistant.helpful}
                          >
                            <ThumbsUp size={13} />
                          </button>
                          <button
                            type="button"
                            className="btn-ghost"
                            style={{ padding: '0.15rem 0.35rem', borderRadius: 6, color: msg.feedback === 'down' ? 'var(--coral)' : undefined }}
                            onClick={() => setFeedback(msg.id, 'down')}
                            title={t.assistant.notHelpful}
                          >
                            <ThumbsDown size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            style={{
              padding: '0.85rem 1.15rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'grid',
              gap: '0.45rem',
            }}
          >
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <input
                type="text"
                className="input"
                placeholder={t.assistant.placeholder}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
                <Send size={16} />
                {t.assistant.send}
              </button>
            </div>
            <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{t.assistant.demoNote}</div>
          </form>
        </div>
      </div>
    </div>
  );
};
