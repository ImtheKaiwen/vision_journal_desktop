import React, { useState, useEffect } from 'react';
import { Flame, LogOut } from 'lucide-react';
import DynamicIslandNav from './components/DynamicIslandNav';
import VisionsView from './views/VisionsView';
import JournalView from './views/JournalView';
import OnboardingView from './views/OnboardingView';
import SettingsView from './views/SettingsView';
import StatsView from './views/StatsView';
import LoginView from './views/LoginView';
import { storage } from './utils/storage';
import { useTranslation } from 'react-i18next';
import './App.css';

const App = () => {
  const { t, i18n } = useTranslation();
  const [isReady, setIsReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [activeTab, setActiveTab] = useState('visions');
  const [actions, setActions] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const settings = storage.getSettings();

    // Apply Language
    if (settings.language) {
      i18n.changeLanguage(settings.language);
    }

    setOnboarded(settings.isOnboarded);

    // Auth Logic
    if (settings.authMethod === 'none' || !settings.isOnboarded) {
      setIsAuthenticated(true);
    }

    setIsReady(true);
  }, [i18n]);

  useEffect(() => {
    if (onboarded && isAuthenticated) {
      const s = storage.getStreak();
      setStreak(s.count || 0);
    }
  }, [activeTab, onboarded, isAuthenticated]);

  const handleOnboardingContinue = () => {
    const settings = storage.getSettings();
    i18n.changeLanguage(settings.language);
    setOnboarded(true);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isReady) return null;

  if (!onboarded) {
    return <OnboardingView onContinue={handleOnboardingContinue} />;
  }

  if (!isAuthenticated) {
    return <LoginView onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="app-main-layout">
      {/* Global Streak Badge */}
      <div className="global-streak-badge glass">
        <Flame size={16} />
        <span>{streak} {t('streak_label')}</span>
      </div>

      {/* Global Logout Button */}
      <button className="global-logout-btn glass" onClick={handleLogout} title={t('logout')}>
        <LogOut size={16} />
      </button>

      <DynamicIslandNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        actions={actions}
      />
      <main className="main-viewport">
        <div className="content-wrapper">
          {activeTab === 'visions' && <VisionsView setActions={setActions} />}
          {activeTab === 'journal' && <JournalView setActions={setActions} />}
          {activeTab === 'stats' && <StatsView setActions={setActions} />}
          {activeTab === 'settings' && <SettingsView setActions={setActions} setActiveTab={setActiveTab} />}
        </div>
      </main>
    </div>
  );
};

export default App;
