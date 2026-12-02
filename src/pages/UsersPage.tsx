import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Edit3, Eye, Plus, Search, ShieldAlert, UserCheck, UserX, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DepartmentId, EmployeeRecord, UserRole } from '../types';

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

export const UsersPage: React.FC = () => {
  const { lang, t, currentUser, employees, setEmployees } = useApp();

  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState<'all' | DepartmentId>('all');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortAsc, setSortAsc] = useState(false);

  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'detail' | null>(null);
  const [selectedEmp, setSelectedEmp] = useState<EmployeeRecord | null>(null);

  const [nameEn, setNameEn] = useState('');
  const [nameFa, setNameFa] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState<DepartmentId>('sales');
  const [role, setRole] = useState<UserRole>('employee');
  const [titleEn, setTitleEn] = useState('');
  const [titleFa, setTitleFa] = useState('');
  const [err, setErr] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = employees.filter((e) => {
      if (deptFilter !== 'all' && e.department !== deptFilter) return false;
      if (roleFilter !== 'all' && e.role !== roleFilter) return false;
      if (statusFilter !== 'all' && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.name.en.toLowerCase().includes(q) ||
        e.name.fa.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.title[lang].toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => (sortAsc ? a.aiRequests - b.aiRequests : b.aiRequests - a.aiRequests));
  }, [employees, search, deptFilter, roleFilter, statusFilter, sortAsc, lang]);

  if (currentUser?.role !== 'admin') {
    return (
      <div className="card" style={{ padding: '2.4rem', textAlign: 'center', maxWidth: 560, margin: '2rem auto' }}>
        <ShieldAlert size={36} color="var(--orange)" style={{ margin: '0 auto 0.75rem' }} />
        <h1 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.45rem' }}>{t.users.restrictedTitle}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{t.users.restrictedDesc}</p>
      </div>
    );
  }

  const openAdd = () => {
    setSelectedEmp(null);
    setNameEn('');
    setNameFa('');
    setEmail('');
    setDept('sales');
    setRole('employee');
    setTitleEn('');
    setTitleFa('');
    setErr('');
    setModalMode('add');
  };

  const openEdit = (emp: EmployeeRecord) => {
    setSelectedEmp(emp);
    setNameEn(emp.name.en);
    setNameFa(emp.name.fa);
    setEmail(emp.email);
    setDept(emp.department);
    setRole(emp.role);
    setTitleEn(emp.title.en);
    setTitleFa(emp.title.fa);
    setErr('');
    setModalMode('edit');
  };

  const saveEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn.trim() || !email.trim() || !email.includes('@')) {
      setErr(t.users.validationErr);
      return;
    }
    if (modalMode === 'add') {
      const created: EmployeeRecord = {
        id: `emp-${Date.now()}`,
        name: { en: nameEn.trim(), fa: nameFa.trim() || nameEn.trim() },
        email: email.trim(),
        department: dept,
        role,
        title: { en: titleEn.trim() || 'Specialist', fa: titleFa.trim() || 'کارشناس' },
        status: 'active',
        lastActive: { en: 'Just now', fa: 'هم‌اکنون' },
        aiRequests: 0,
        joinedDate: new Date().toISOString().slice(0, 10),
        location: { en: 'Tehran HQ', fa: 'دفتر مرکزی تهران' },
      };
      setEmployees((prev) => [created, ...prev]);
    } else if (modalMode === 'edit' && selectedEmp) {
      setEmployees((prev) =>
        prev.map((item) =>
          item.id === selectedEmp.id
            ? {
                ...item,
                name: { en: nameEn.trim(), fa: nameFa.trim() || nameEn.trim() },
                email: email.trim(),
                department: dept,
                role,
                title: { en: titleEn.trim() || item.title.en, fa: titleFa.trim() || item.title.fa },
              }
            : item
        )
      );
    }
    setModalMode(null);
  };

  const toggleStatus = (id: string) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: e.status === 'active' ? 'inactive' : 'active' } : e))
    );
  };

  return (
    <div style={{ display: 'grid', gap: '1.2rem' }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">{t.users.title}</h1>
          <p className="page-subtitle">{t.users.subtitle}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <Plus size={16} />
          {t.users.addUser}
        </button>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={15} style={{ position: 'absolute', top: '50%', insetInlineStart: '0.8rem', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="search"
            className="input"
            style={{ paddingInlineStart: '2.2rem' }}
            placeholder={t.users.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="select" style={{ flex: '0 1 190px' }} value={deptFilter} onChange={(e) => setDeptFilter(e.target.value as 'all' | DepartmentId)}>
          <option value="all">{t.users.allDepts}</option>
          {ALL_DEPTS.map((d) => <option key={d} value={d}>{t.departments[d]}</option>)}
        </select>
        <select className="select" style={{ flex: '0 1 165px' }} value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}>
          <option value="all">{t.users.allRoles}</option>
          <option value="admin">{t.roles.admin}</option>
          <option value="manager">{t.roles.manager}</option>
          <option value="employee">{t.roles.employee}</option>
        </select>
        <select className="select" style={{ flex: '0 1 150px' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}>
          <option value="all">{t.users.allStatus}</option>
          <option value="active">{t.users.active}</option>
          <option value="inactive">{t.users.inactive}</option>
        </select>
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.users.rosterNote}</div>

      {/* Table */}
      <div className="card table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>{t.users.colName}</th>
              <th>{t.users.colDept}</th>
              <th>{t.users.colRole}</th>
              <th>{t.users.colStatus}</th>
              <th>
                <button type="button" className="btn-ghost" style={{ padding: 0, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 700 }} onClick={() => setSortAsc((s) => !s)}>
                  {t.users.colRequests}
                  <ArrowUpDown size={13} />
                </button>
              </th>
              <th>{t.users.colActions}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  {t.users.noUsers}
                </td>
              </tr>
            ) : (
              filtered.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{emp.name[lang]}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{emp.title[lang]} · {emp.email}</div>
                  </td>
                  <td><span className="badge badge-blue">{t.departments[emp.department]}</span></td>
                  <td><span className="badge badge-violet">{t.roles[emp.role]}</span></td>
                  <td>
                    <span className={`badge ${emp.status === 'active' ? 'badge-emerald' : 'badge-coral'}`}>
                      {emp.status === 'active' ? t.users.active : t.users.inactive}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700 }}>{emp.aiRequests}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.35rem' }}>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSelectedEmp(emp); setModalMode('detail'); }} title={t.users.details}>
                        <Eye size={13} />
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => openEdit(emp)} title={t.users.edit}>
                        <Edit3 size={13} />
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${emp.status === 'active' ? 'btn-danger' : 'btn-secondary'}`}
                        onClick={() => toggleStatus(emp.id)}
                        title={emp.status === 'active' ? t.users.deactivate : t.users.activate}
                      >
                        {emp.status === 'active' ? <UserX size={13} /> : <UserCheck size={13} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {(modalMode === 'add' || modalMode === 'edit') && (
        <div className="modal-overlay" onClick={() => setModalMode(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                {modalMode === 'add' ? t.users.modalAddTitle : t.users.modalEditTitle}
              </h2>
              <button type="button" className="icon-btn" onClick={() => setModalMode(null)}><X size={18} /></button>
            </div>
            <form onSubmit={saveEmployee} style={{ display: 'grid', gap: '0.85rem' }}>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.nameEn}</label>
                  <input type="text" className="input" value={nameEn} onChange={(e) => setNameEn(e.target.value)} required />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.nameFa}</label>
                  <input type="text" className="input" value={nameFa} onChange={(e) => setNameFa(e.target.value)} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.email}</label>
                <input type="email" className="input" style={{ direction: 'ltr' }} value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.colDept}</label>
                  <select className="select" value={dept} onChange={(e) => setDept(e.target.value as DepartmentId)}>
                    {ALL_DEPTS.map((d) => <option key={d} value={d}>{t.departments[d]}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.colRole}</label>
                  <select className="select" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
                    <option value="employee">{t.roles.employee}</option>
                    <option value="manager">{t.roles.manager}</option>
                    <option value="admin">{t.roles.admin}</option>
                  </select>
                </div>
              </div>
              <div className="grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.jobTitleEn}</label>
                  <input type="text" className="input" value={titleEn} onChange={(e) => setTitleEn(e.target.value)} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.25rem' }}>{t.users.jobTitleFa}</label>
                  <input type="text" className="input" value={titleFa} onChange={(e) => setTitleFa(e.target.value)} />
                </div>
              </div>
              {err && <div className="badge badge-coral">{err}</div>}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.6rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setModalMode(null)}>{t.documents.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.users.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {modalMode === 'detail' && selectedEmp && (
        <div className="modal-overlay" onClick={() => setModalMode(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{t.users.modalDetailTitle}</h2>
              <button type="button" className="icon-btn" onClick={() => setModalMode(null)}><X size={18} /></button>
            </div>
            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.9rem' }}>
              <div><strong>{selectedEmp.name[lang]}</strong> — {selectedEmp.title[lang]}</div>
              <div style={{ color: 'var(--text-muted)' }}>{selectedEmp.email}</div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="badge badge-blue">{t.departments[selectedEmp.department]}</span>
                <span className="badge badge-violet">{t.roles[selectedEmp.role]}</span>
                <span className={`badge ${selectedEmp.status === 'active' ? 'badge-emerald' : 'badge-coral'}`}>
                  {selectedEmp.status === 'active' ? t.users.active : t.users.inactive}
                </span>
              </div>
              <div className="card" style={{ padding: '0.85rem', marginTop: '0.4rem', display: 'grid', gap: '0.35rem', background: 'var(--bg-elevated)' }}>
                <div>{selectedEmp.location[lang]}</div>
                <div>{t.users.colRequests}: <strong>{selectedEmp.aiRequests}</strong></div>
                <div>Joined: {selectedEmp.joinedDate} · Last Active: {selectedEmp.lastActive[lang]}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
