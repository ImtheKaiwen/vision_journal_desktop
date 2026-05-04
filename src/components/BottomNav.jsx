import React from 'react';
import { Compass, Book, Activity, Settings } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'visions', icon: Compass, label: 'Vizyon' },
    { id: 'journal', icon: Book, label: 'Günlük' },
    { id: 'stats', icon: Activity, label: 'İstatistik' },
    { id: 'settings', icon: Settings, label: 'Ayarlar' },
  ];

  return (
    <nav className="bottom-nav-container">
      <div className="bottom-nav glass">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              <Icon size={24} />
              <span className="nav-label">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
