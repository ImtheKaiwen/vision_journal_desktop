import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Save, Plus, Trash2, Search, Calendar, Copy, CheckSquare, Square, X, Check, Clock, Edit3, PenTool, ChevronDown } from 'lucide-react';
import { storage } from '../utils/storage';
import './JournalView.css';

const JournalView = () => {
  const { t, i18n } = useTranslation();
  const [entries, setEntries] = useState([]);
  const [activeEntryId, setActiveEntryId] = useState(null);
  const [content, setContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [activeWeekFilter, setActiveWeekFilter] = useState('all');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);

  const [showSuccess, setShowSuccess] = useState(false);
  const editorRef = useRef(null);
  const hasInitialized = useRef(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const data = storage.getJournalEntries();
    setEntries(data);
    if (!hasInitialized.current && data.length > 0) {
      setActiveEntryId(data[0].id);
      setContent(data[0].content);
      hasInitialized.current = true;
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsFilterDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.focus();
        const len = editorRef.current.value.length;
        editorRef.current.setSelectionRange(len, len);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [activeEntryId, showSuccess, isSelectionMode]);

  const groupedByWeek = useMemo(() => {
    const groups = {};
    const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR';
    entries.forEach(e => {
      if (!e.date) return;
      const parts = e.date.split('.');
      if (parts.length < 3) return;
      const d = new Date(parts[2], parts[1] - 1, parts[0]);
      const weekNum = Math.ceil((d.getDate() + new Date(d.getFullYear(), d.getMonth(), 1).getDay()) / 7);
      const weekLabel = `${t('week')} ${weekNum} - ${d.toLocaleString(locale, { month: 'long' })}`;
      if (!groups[weekLabel]) groups[weekLabel] = [];
      groups[weekLabel].push(e);
    });
    return groups;
  }, [entries, i18n.language, t]);

  const handleSave = () => {
    const text = content.trim();
    if (!text) return;
    const now = new Date();
    const today = now.toLocaleDateString('tr-TR'); // Storage format is always same
    const time = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

    setEntries(prevEntries => {
      let updated;
      if (activeEntryId) {
        updated = prevEntries.map(e => e.id === activeEntryId ? { ...e, content: text, date: today, time } : e);
      } else {
        const newId = Date.now().toString();
        const newE = { id: newId, date: today, time, content: text };
        updated = [newE, ...prevEntries];
        setActiveEntryId(null);
        setContent('');
      }
      storage.saveJournalEntries(updated);
      return [...updated];
    });
    storage.updateStreak();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleStartNew = () => {
    setActiveEntryId(null);
    setContent('');
    setIsSelectionMode(false);
    setSelectedIds([]);
  };

  const filtered = useMemo(() => {
    let list = entries;
    if (activeWeekFilter !== 'all') {
      list = groupedByWeek[activeWeekFilter] || [];
    }
    return list.filter(e => e.content.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [entries, activeWeekFilter, searchQuery, groupedByWeek]);

  const activeEntry = entries.find(e => e.id === activeEntryId);
  const formatForCopy = (e) => {
    const timeStr = e.time ? ` ${e.time}` : '';
    return `[${e.date}${timeStr}]\n${e.content}`;
  };

  return (
    <div className="view-container fadeIn">
      <header className="view-header">
        <h1 className="view-title">{t('journal')}</h1>
        <p className="view-subtitle">{t('journal_subtitle')}</p>
      </header>

      <div className="journal-dashboard-desktop">
        <aside className="journal-sidebar-desktop glass">
          <div className="sidebar-top">
            {isSelectionMode ? (
              <div className="selection-actions">
                <button className="bulk-btn select-all" onClick={() => setSelectedIds(filtered.map(e => e.id))}><CheckSquare size={16} /> {t('all')}</button>
                <button className="bulk-btn del" onClick={() => {
                  if (selectedIds.length === 0) return;
                  if (!confirm(t('confirm_delete'))) return;
                  const next = entries.filter(e => !selectedIds.includes(e.id));
                  setEntries(next);
                  storage.saveJournalEntries(next);
                  setSelectedIds([]);
                  setIsSelectionMode(false);
                  if (selectedIds.includes(activeEntryId)) handleStartNew();
                }}><Trash2 size={16} /></button>
                <button className="bulk-btn copy" onClick={() => {
                  const text = entries.filter(e => selectedIds.includes(e.id)).map(formatForCopy).join('\n\n---\n\n');
                  navigator.clipboard.writeText(text);
                  setIsSelectionMode(false);
                  setSelectedIds([]);
                }}><Copy size={16} /></button>
                <button className="bulk-btn cancel" onClick={() => { setIsSelectionMode(false); setSelectedIds([]); }}><X size={16} /></button>
              </div>
            ) : (
              <button className="new-entry-btn-full" onClick={handleStartNew}>
                <Plus size={20} />
                <span>{t('new_entry')}</span>
              </button>
            )}
          </div>

          <div className="sidebar-controls">
            <div className="search-box-mini">
              <Search size={16} />
              <input type="text" placeholder={t('search_placeholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <button className={`select-mode-toggle ${isSelectionMode ? 'active' : ''}`} onClick={() => setIsSelectionMode(!isSelectionMode)}>
              <CheckSquare size={18} />
            </button>
          </div>

          <div className="week-filter-area" ref={dropdownRef}>
            <div className="custom-dropdown-btn" onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}>
              <Calendar size={14} className="dropdown-icon-left" />
              <span>{activeWeekFilter === 'all' ? t('all_time') : activeWeekFilter}</span>
              <ChevronDown size={14} className="dropdown-icon-right" />
            </div>
            {isFilterDropdownOpen && (
              <div className="custom-dropdown-list glass">
                <div
                  className={`dropdown-item ${activeWeekFilter === 'all' ? 'active' : ''}`}
                  onClick={() => { setActiveWeekFilter('all'); setIsFilterDropdownOpen(false); }}
                >
                  {t('all_time')}
                </div>
                {Object.keys(groupedByWeek).map(w => (
                  <div
                    key={w}
                    className={`dropdown-item ${activeWeekFilter === w ? 'active' : ''}`}
                    onClick={() => { setActiveWeekFilter(w); setIsFilterDropdownOpen(false); }}
                  >
                    {w}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="entry-scroll-area">
            {filtered.map(e => (
              <div
                key={e.id}
                className={`entry-card-mini ${activeEntryId === e.id ? 'active' : ''} ${selectedIds.includes(e.id) ? 'selected' : ''}`}
                onClick={() => {
                  if (isSelectionMode) {
                    setSelectedIds(prev => prev.includes(e.id) ? prev.filter(id => id !== e.id) : [...prev, e.id]);
                  } else {
                    setActiveEntryId(e.id);
                    setContent(e.content);
                  }
                }}
              >
                <div className="card-header-mini">
                  <span className="date-tag">
                    {isSelectionMode && (selectedIds.includes(e.id) ? <CheckSquare size={14} color="var(--accent-green)" /> : <Square size={14} />)}
                    {e.date} {e.time && <span className="time-sub-tag"><Clock size={10} /> {e.time}</span>}
                  </span>
                </div>
                <p className="card-preview-mini">{e.content}</p>
              </div>
            ))}
          </div>
        </aside>

        <main className="journal-editor-desktop glass">
          <div className="editor-top-bar">
            <div className="current-entry-info">
              <div className={`status-badge ${activeEntryId ? 'edit' : 'new'}`}>
                {activeEntryId ? <Edit3 size={12} /> : <PenTool size={12} />}
                <span>{activeEntryId ? t('editing_entry') : t('new_entry')}</span>
              </div>
              <h2 className="current-date-display">
                {activeEntryId ? activeEntry?.date : new Date().toLocaleDateString('tr-TR')}
                <span className="time-display-editor"> {activeEntryId ? activeEntry?.time : new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
              </h2>
            </div>
            <div className="editor-actions">
              {showSuccess && <div className="save-success-toast"><Check size={14} /> {t('save_success')}</div>}
              <button className="copy-all-btn" onClick={() => {
                const text = activeEntryId ? formatForCopy(activeEntry) : content;
                navigator.clipboard.writeText(text);
              }}><Copy size={18} /></button>
              <button className="save-entry-btn-desktop" onClick={handleSave}>
                <Save size={20} />
                <span>{t('save')}</span>
              </button>
            </div>
          </div>
          <textarea
            ref={editorRef}
            key={activeEntryId || 'new'}
            className="editor-main-textarea"
            placeholder={t('journal_placeholder')}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          ></textarea>
        </main>
      </div>
    </div>
  );
};

export default JournalView;
