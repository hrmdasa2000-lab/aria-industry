import React, { useMemo, useState } from 'react';
import { Bot, Eye, FileText, Lock, Plus, Search, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DepartmentId, DocumentType, SampleDocument } from '../types';

const ALL_DEPTS: DepartmentId[] = [
  'management',
  'hr',
  'sales',
  'finance',
  'tech_support',
  'warehouse',
  'it',
  'procurement',
];
const ALL_TYPES: DocumentType[] = ['handbook', 'policy', 'procedure', 'report', 'manual'];

export const DocumentsPage: React.FC = () => {
  const {
    lang,
    t,
    currentUser,
    documents,
    addDocument,
    previewDocId,
    setPreviewDocId,
    startAssistantWithPrompt,
  } = useApp();

  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState<'all' | DepartmentId>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | DocumentType>('all');
  const [uploadOpen, setUploadOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newDept, setNewDept] = useState<DepartmentId>('hr');
  const [newType, setNewType] = useState<DocumentType>('policy');
  const [newAccess, setNewAccess] = useState<'all' | 'manager' | 'admin'>('all');
  const [newSummary, setNewSummary] = useState('');
  const [formErr, setFormErr] = useState('');

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return documents.filter((d) => {
      if (deptFilter !== 'all' && d.department !== deptFilter) return false;
      if (typeFilter !== 'all' && d.type !== typeFilter) return false;
      if (currentUser?.role === 'employee' && d.accessLevel === 'admin') return false;
      if (!q) return true;
      return (
        d.title.en.toLowerCase().includes(q) ||
        d.title.fa.toLowerCase().includes(q) ||
        d.summary[lang].toLowerCase().includes(q) ||
        d.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [documents, search, deptFilter, typeFilter, currentUser, lang]);

  const previewDoc = useMemo(
    () => documents.find((d) => d.id === previewDocId) || null,
    [documents, previewDocId]
  );

  const handleSimulatedUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) {
      setFormErr(t.users.validationErr);
      return;
    }
    const created: SampleDocument = {
      id: `doc-custom-${Date.now()}`,
      title: { en: newTitle.trim(), fa: newTitle.trim() },
      department: newDept,
      type: newType,
      accessLevel: newAccess,
      updatedAt: new Date().toISOString().slice(0, 10),
      version: 'v1.0 (Demo)',
      author: currentUser ? currentUser.name : { en: 'Demo User', fa: 'کاربر دمو' },
      summary: { en: newSummary.trim(), fa: newSummary.trim() },
      sections: [
        {
          heading: { en: 'Simulated Document Content', fa: 'محتوای شبیه‌سازی‌شده سند' },
          body: { en: newSummary.trim(), fa: newSummary.trim() },
        },
      ],
      keywords: newTitle.trim().toLowerCase().split(/\s+/),
    };
    addDocument(created);
    setUploadOpen(false);
    setNewTitle('');
    setNewSummary('');
    setFormErr('');
    setPreviewDocId(created.id);
  };

  return (
    <div style={{ display: 'grid', gap: '1.25rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.documents.title}</h1>
          <p className="page-subtitle">{t.documents.subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setUploadOpen(true)}>
          <Plus size={16} />
          {t.documents.uploadBtn}
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ position: 'relative', flex: '1 1 260px' }}>
          <Search size={15} style={{ position: 'absolute', top: '50%', insetInlineStart: '0.8rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="input"
            style={{ paddingInlineStart: '2.25rem' }}
            placeholder={t.documents.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select className="select" style={{ flex: '0 1 210px' }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value as 'all' | DepartmentId)}>
          <option value="all">{t.documents.allDepartments}</option>
          {ALL_DEPTS.map((d) => (
            <option key={d} value={d}>
              {t.departments[d]}
            </option>
          ))}
        </select>

        <select className="select" style={{ flex: '0 1 180px' }} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as 'all' | DocumentType)}>
          <option value="all">{t.documents.allTypes}</option>
          {ALL_TYPES.map((tp) => (
            <option key={tp} value={tp}>
              {t.documents.types[tp]}
            </option>
          ))}
        </select>
      </div>

      {/* Document Cards */}
      {filteredDocs.length === 0 ? (
        <div className="card" style={{ padding: '2.2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          {t.documents.noDocs}
        </div>
      ) : (
        <div className="grid-3">
          {filteredDocs.map((doc) => (
            <div key={doc.id} className="card card-interactive" style={{ padding: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                <span className="badge badge-blue">{t.departments[doc.department]}</span>
                <span className="badge badge-violet">{t.documents.types[doc.type]}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <FileText size={20} color="var(--cyan)" style={{ marginTop: 2, flexShrink: 0 }} />
                <h2 style={{ fontSize: '1rem', fontWeight: 800, lineHeight: 1.35 }}>{doc.title[lang]}</h2>
              </div>

              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', flex: 1 }}>{doc.summary[lang]}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Lock size={12} />
                  {t.documents.access[doc.accessLevel]}
                </span>
                <span>{doc.version} · {doc.updatedAt}</span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                <button type="button" className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => setPreviewDocId(doc.id)}>
                  <Eye size={14} />
                  {t.documents.preview}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() =>
                    startAssistantWithPrompt({
                      department: doc.department,
                      prompt:
                        lang === 'fa'
                          ? `لطفاً خلاصه و نکات کلیدی «${doc.title.fa}» را توضیح بده`
                          : `Summarize the key rules in ${doc.title.en}`,
                    })
                  }
                >
                  <Bot size={14} />
                  {t.documents.askAbout}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      {previewDoc && (
        <div className="modal-overlay" onClick={() => setPreviewDocId(null)}>
          <div className="modal-box modal-box-lg" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.5rem' }}>
                  <span className="badge badge-blue">{t.departments[previewDoc.department]}</span>
                  <span className="badge badge-violet">{t.documents.types[previewDoc.type]}</span>
                  <span className="badge badge-emerald">{t.documents.access[previewDoc.accessLevel]}</span>
                </div>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>{previewDoc.title[lang]}</h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                  {t.documents.author}: {previewDoc.author[lang]} · {t.documents.version}: {previewDoc.version} · {t.documents.updated}: {previewDoc.updatedAt}
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setPreviewDocId(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div style={{ background: 'var(--bg-elevated)', borderRadius: 12, padding: '1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {previewDoc.summary[lang]}
            </div>

            <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.25rem' }}>
              {previewDoc.sections.map((sec) => (
                <div key={sec.heading.en} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.85rem' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--blue)' }}>
                    {sec.heading[lang]}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.7 }}>{sec.body[lang]}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setPreviewDocId(null)}>
                {t.documents.cancel}
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const doc = previewDoc;
                  setPreviewDocId(null);
                  startAssistantWithPrompt({
                    department: doc.department,
                    prompt:
                      lang === 'fa'
                        ? `سوال درباره سند «${doc.title.fa}»: نکات کلیدی چیست؟`
                        : `Explain key takeaways from ${doc.title.en}`,
                  });
                }}
              >
                <Bot size={15} />
                {t.documents.askAbout}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Upload Modal */}
      {uploadOpen && (
        <div className="modal-overlay" onClick={() => setUploadOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Upload size={18} color="var(--blue)" />
                {t.documents.uploadTitle}
              </h2>
              <button type="button" className="icon-btn" onClick={() => setUploadOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="badge badge-demo" style={{ borderRadius: 10, padding: '0.6rem 0.85rem', marginBottom: '1rem', whiteSpace: 'normal' }}>
              {t.documents.uploadNotice}
            </div>

            <form onSubmit={handleSimulatedUpload} style={{ display: 'grid', gap: '0.85rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem' }}>{t.documents.docTitleLabel}</label>
                <input type="text" className="input" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} required />
              </div>

              <div className="grid-3">
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem' }}>{t.documents.docDeptLabel}</label>
                  <select className="select" value={newDept} onChange={(e) => setNewDept(e.target.value as DepartmentId)}>
                    {ALL_DEPTS.map((d) => (
                      <option key={d} value={d}>{t.departments[d]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem' }}>{t.documents.docTypeLabel}</label>
                  <select className="select" value={newType} onChange={(e) => setNewType(e.target.value as DocumentType)}>
                    {ALL_TYPES.map((tp) => (
                      <option key={tp} value={tp}>{t.documents.types[tp]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem' }}>{t.documents.docAccessLabel}</label>
                  <select className="select" value={newAccess} onChange={(e) => setNewAccess(e.target.value as 'all' | 'manager' | 'admin')}>
                    <option value="all">{t.documents.access.all}</option>
                    <option value="manager">{t.documents.access.manager}</option>
                    <option value="admin">{t.documents.access.admin}</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem' }}>{t.documents.docSummaryLabel}</label>
                <textarea rows={4} className="textarea" value={newSummary} onChange={(e) => setNewSummary(e.target.value)} required />
              </div>

              {formErr && <div className="badge badge-coral">{formErr}</div>}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setUploadOpen(false)}>{t.documents.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.documents.saveDoc}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
