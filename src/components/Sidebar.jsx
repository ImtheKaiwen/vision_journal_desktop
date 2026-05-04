import React from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Book, Activity, Settings, MessageSquare, Plus, User } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation();

  const menuItems = [
    { id: 'visions', icon: Compass, label: t('visions') },
    { id: 'journal', icon: Book, label: t('journal') },
    { id: 'ai', icon: MessageSquare, label: t('ai_assistant') },
    { id: 'stats', icon: Activity, label: t('stats') },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">VJ</div>
          <span>VisionJournal</span>
        </div>
      </div>

      <button className="add-btn">
        <Plus size={20} />
        <span>{t('new_vision')}</span>
      </button>

      <nav className="sidebar-nav">
        <div className="nav-subtitle">{t('profile')}</div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
              {activeTab === item.id && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <button 
          className={`sidebar-item ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => onTabChange('settings')}
        >
          <Settings size={20} />
          <span>{t('settings')}</span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <span className="username">Kullanıcı</span>
            <span className="user-tier">Starter</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
