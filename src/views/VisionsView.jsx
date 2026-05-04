import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Plus, Trash2, X } from 'lucide-react';
import { storage } from '../utils/storage';
import './VisionsView.css';

const VisionsView = () => {
  const { t } = useTranslation();
  const [visions, setVisions] = useState([]);
  const [streak, setStreak] = useState({ count: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVision, setNewVision] = useState({
    title: '',
    desc: '',
    type: 'timed',
    targetDays: 30
  });

  useEffect(() => {
    const data = storage.getVisions();
    const sanitized = data.map(v => ({
      ...v,
      progress: Number(v.progress) || 0,
      targetDays: Number(v.targetDays) || 30
    }));
    setVisions(sanitized);
    setStreak(storage.getStreak());
  }, []);

  const handleCheckIn = (id) => {
    const today = new Date().toLocaleDateString();
    const vision = visions.find(v => v.id === id);
    if (!vision || vision.lastCheckInDate === today) return;

    const nextVisions = visions.map(v => {
      if (v.id === id) {
        const days = Number(v.targetDays) || 30;
        const currentProgress = Number(v.progress) || 0;
        const increment = v.type === 'timed' ? (100 / days) : 10;
        const nextProgress = Math.min(currentProgress + increment, 100);
        return {
          ...v,
          progress: nextProgress,
          completed: nextProgress >= 100,
          lastCheckInDate: today
        };
      }
      return v;
    });

    setVisions(nextVisions);
    storage.saveVisions(nextVisions);
    storage.updateStreak();
    setStreak(storage.getStreak());
  };

  const handleDelete = (id) => {
    if (!confirm(t('confirm_delete', 'Bu vizyonu silmek istediğine emin misin?'))) return;
    const nextVisions = visions.filter(v => v.id !== id);
    setVisions(nextVisions);
    storage.saveVisions(nextVisions);
  };

  const handleAddVision = () => {
    if (!newVision.title.trim()) return;
    const days = Number(newVision.targetDays) || 30;

    const vision = {
      id: Date.now(),
      title: newVision.title.trim(),
      desc: newVision.desc.trim(),
      progress: 0,
      target: newVision.type === 'timed' ? `${days} ${t('day', 'Gün')}` : t('untimed', 'Süresiz'),
      targetDays: days,
      type: newVision.type,
      completed: false,
      lastCheckInDate: null
    };

    const nextVisions = [...visions, vision];
    setVisions(nextVisions);
    storage.saveVisions(nextVisions);
    setIsModalOpen(false);
    setNewVision({ title: '', desc: '', type: 'timed', targetDays: 30 });
  };

  const filteredVisions = visions.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'all' || v.type === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const today = new Date().toLocaleDateString();

  return (
    <div className="view-container fadeIn">
      <header className="view-header">
        <h1 className="view-title">{t('visions')}</h1>
        <p className="view-subtitle">{t('vision_subtitle')}</p>
      </header>

      <div className="visions-toolbar-desktop">
        <div className="search-pill-desktop glass">
          <Search size={20} className="icon" />
          <input
            type="text"
            placeholder="..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-pill-group glass">
          {['all', 'timed', 'untimed'].map(f => (
            <button
              key={f}
              className={`f-pill ${activeFilter === f ? 'active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f === 'all' ? t('all') : (f === 'timed' ? t('timed') : t('untimed'))}
            </button>
          ))}
        </div>
        <button
          className="add-vision-btn-desktop"
          onClick={() => setIsModalOpen(true)}
          type="button"
        >
          <Plus size={20} />
          <span>{t('new_vision')}</span>
        </button>
      </div>

      <div className="visions-grid-desktop-clean">
        {filteredVisions.map(v => (
          <div key={v.id} className={`vision-card-desktop-clean glass ${v.completed ? 'completed' : ''}`}>
            <div className="card-top">
              <span className="type-tag">{v.type === 'timed' ? t('timed') : t('untimed')}</span>
              <button className="delete-btn" onClick={() => handleDelete(v.id)}><Trash2 size={16} /></button>
            </div>
            <h3 className="v-title">{v.title}</h3>
            <p className="v-desc">{v.desc}</p>
            <div className="card-footer">
              <div className="v-progress-info">
                <div className="p-labels">
                  <span>%{Math.round(Number(v.progress) || 0)}</span>
                  <span>{v.target}</span>
                </div>
                <div className="p-track">
                  <div className="p-fill" style={{ width: `${Number(v.progress) || 0}%` }} />
                </div>
              </div>
              <button
                className={`check-btn ${v.lastCheckInDate === today ? 'done' : ''}`}
                onClick={() => handleCheckIn(v.id)}
                disabled={v.completed || v.lastCheckInDate === today}
              >
                {v.completed ? t('completed') : (v.lastCheckInDate === today ? t('done_today', 'Bugün Tamam') : t('check_in', 'Check-in'))}
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-spacious glass fadeIn">
            <div className="modal-header">
              <h2>{t('new_vision')}</h2>
              <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>{t('vision_title', 'Vizyon Başlığı')}</label>
                <input
                  type="text"
                  value={newVision.title}
                  onChange={(e) => setNewVision({ ...newVision, title: e.target.value })}
                  placeholder="..."
                />
              </div>
              <div className="form-group">
                <label>{t('description', 'Açıklama')}</label>
                <textarea
                  value={newVision.desc}
                  onChange={(e) => setNewVision({ ...newVision, desc: e.target.value })}
                  placeholder="..."
                />
              </div>
              <div className="type-selector-spacious">
                <button className={newVision.type === 'timed' ? 'active' : ''} onClick={() => setNewVision({ ...newVision, type: 'timed' })}>{t('timed')}</button>
                <button className={newVision.type === 'untimed' ? 'active' : ''} onClick={() => setNewVision({ ...newVision, type: 'untimed' })}>{t('untimed')}</button>
              </div>
              {newVision.type === 'timed' && (
                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label>{t('target_day', 'Hedef Gün')}</label>
                  <input
                    type="number"
                    value={newVision.targetDays}
                    onChange={(e) => setNewVision({ ...newVision, targetDays: e.target.value })}
                  />
                </div>
              )}
            </div>
            <button className="submit-vision-btn" onClick={handleAddVision}>{t('start_vision', 'Vizyonu Başlat')}</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisionsView;
