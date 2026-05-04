import React from 'react';
import { useTranslation } from 'react-i18next';
import { Compass, Book, Activity, Settings } from 'lucide-react';
import './DynamicIslandNav.css';

const DynamicIslandNav = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'visions', icon: Compass },
    { id: 'journal', icon: Book },
    { id: 'stats', icon: Activity },
    { id: 'settings', icon: Settings },
  ];

  return (
    <div className="dynamic-island-container">
      <nav className="dynamic-island-nav">
        <div className="nav-group">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`nav-button ${isActive ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={22} />
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default DynamicIslandNav;
