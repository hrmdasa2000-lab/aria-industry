import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Briefcase,
  Coins,
  Cpu,
  FileText,
  Package,
  Send,
  ShoppingCart,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEPARTMENT_ASSISTANTS } from '../data/demoData';
import type { ChatMessage, DepartmentAssistantConfig } from '../types';
import { generateDemoResponse } from '../utils/demoAiEngine';

const ICONS: Record<DepartmentAssistantConfig['id'], React.ReactNode> = {
  hr: <Briefcase size={22} />,
  sales: <TrendingUp size={22} />,
  finance: <Coins size={22} />,
  it: <Cpu size={22} />,
  warehouse: <Package size={22} />,
  procurement: <ShoppingCart size={22} />,
};

export const DepartmentAssistantsPage: React.FC = () => {
  const { lang, t, documents, setPreviewDocId, navigate, startAssistantWithPrompt } = useApp();
  const [selectedId, setSelectedId] = useState<DepartmentAssistantConfig['id'] | null>(null);
  const [miniMessages, setMiniMessages] = useState<Record<string, ChatMessage[]>>({});
  const [miniInput, setMiniInput] = useState('');

  const selected = DEPARTMENT_ASSISTANTS.find((a) => a.id === selectedId) || null;

  const sendMini = (ast: DepartmentAssistantConfig, textOverride?: string) => {
    const q = (textOverride ?? miniInput).trim();
    if (!q) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const res = generateDemoResponse(q, lang, ast.id, ast.department, documents);
    const existing = miniMessages[ast.id] || [
      { id: 'ex-u', sender: 'user', text: ast.exampleConversation.user[lang], timestamp: '09:15' },
      {
        id: 'ex-a',
        sender: 'assistant',
        text: ast.exampleConversation.assistant[lang],
        timestamp: '09:15',
        referencedDocIds: ast.exampleConversation.docId ? [ast.exampleConversation.docId] : [],
      },
    ];
    setMiniMessages((prev) => ({
      ...prev,
      [ast.id]: [
        ...existing,
        { id: `u-${Date.now()}`, sender: 'user', text: q, timestamp: now },
        { id: `a-${Date.now() + 1}`, sender: 'assistant', text: res.text, timestamp: now, referencedDocIds: res.referencedDocIds },
      ],
    }));
    if (!textOverride) setMiniInput('');
  };

  if (selected) {
    const activeMsgs = miniMessages[selected.id] || [
      { id: 'ex-u', sender: 'user', text: selected.exampleConversation.user[lang], timestamp: '09:15' },
      {
        id: 'ex-a',
        sender: 'assistant',
        text: selected.exampleConversation.assistant[lang],
        timestamp: '09:15',
        referencedDocIds: selected.exampleConversation.docId ? [selected.exampleConversation.docId] : [],
      },
    ];

    return (
      <div style={{ display: 'grid', gap: '1.15rem' }}>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedId(null)}>
              {lang === 'fa' ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
              {t.departmentsPage.backToAll}
            </button>
            <h1 className="page-title">{selected.name[lang]}</h1>
            <span className="badge badge-demo">{t.brand.demoMode}</span>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => startAssistantWithPrompt({ assistantId: selected.id, department: selected.department })}
          >
            {t.assistant.newChat}
          </button>
        </div>

        <div className="grid-asym">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', minHeight: '480px', overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: `${selected.accent}20`, color: selected.accent, display: 'grid', placeItems: 'center' }}>
                {ICONS[selected.id]}
              </span>
              <div>
                <div style={{ fontWeight: 800 }}>{selected.name[lang]}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{selected.shortRole[lang]}</div>
              </div>
            </div>

            <div className="chat-messages">
              {activeMsgs.map((m) => (
                <div key={m.id} className={`msg-row ${m.sender}`}>
                  <div className="msg-bubble">
                    {m.text}
                    {m.referencedDocIds && m.referencedDocIds.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
                        {m.referencedDocIds.map((docId) => {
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
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMini(selected);
              }}
              style={{ padding: '0.85rem 1.15rem', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '0.6rem' }}
            >
              <input
                type="text"
                className="input"
                placeholder={t.departmentsPage.askPlaceholder}
                value={miniInput}
                onChange={(e) => setMiniInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" disabled={!miniInput.trim()}>
                <Send size={15} />
                {t.assistant.send}
              </button>
            </form>
          </div>

          <div style={{ display: 'grid', gap: '1rem', alignContent: 'start' }}>
            <div className="card" style={{ padding: '1.15rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.55rem' }}>{t.departmentsPage.capabilities}</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>{selected.description[lang]}</p>
              <ul style={{ paddingInlineStart: '1.1rem', display: 'grid', gap: '0.45rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {selected.capabilities[lang].map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: '1.15rem' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.65rem' }}>{t.departmentsPage.suggested}</h3>
              <div style={{ display: 'grid', gap: '0.5rem' }}>
                {selected.suggestedQuestions[lang].map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ justifyContent: 'flex-start', whiteSpace: 'normal', textAlign: 'start' }}
                    onClick={() => sendMini(selected, q)}
                  >
                    <Bot size={14} style={{ flexShrink: 0 }} />
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.departmentsPage.title}</h1>
          <p className="page-subtitle">{t.departmentsPage.subtitle}</p>
        </div>
        <span className="badge badge-demo">
          <Sparkles size={12} />
          {t.brand.demoMode}
        </span>
      </div>

      <div className="grid-3">
        {DEPARTMENT_ASSISTANTS.map((ast) => (
          <div key={ast.id} className="card card-interactive" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  background: `${ast.accent}20`,
                  color: ast.accent,
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {ICONS[ast.id]}
              </span>
              <span className="badge badge-blue">{t.departments[ast.department]}</span>
            </div>

            <div>
              <h2 style={{ fontSize: '1.08rem', fontWeight: 800 }}>{ast.name[lang]}</h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>{ast.description[lang]}</p>
            </div>

            <div style={{ background: 'var(--bg-elevated)', borderRadius: 10, padding: '0.75rem', fontSize: '0.79rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{t.departmentsPage.examplePreview}</div>
              <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>"{ast.exampleConversation.user[lang]}"</div>
              <div style={{ color: 'var(--text-secondary)' }}>{ast.exampleConversation.assistant[lang].slice(0, 115)}...</div>
            </div>

            <div style={{ marginTop: 'auto', display: 'grid', gap: '0.45rem' }}>
              <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={() => setSelectedId(ast.id)}>
                {t.departmentsPage.openWorkspace}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
