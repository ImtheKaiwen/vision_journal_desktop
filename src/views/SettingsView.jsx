import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { User, Globe, Shield, Save, Trash2, Download, Upload, Check, Info, ChevronRight, Lock, Key, Monitor } from 'lucide-react';
import { storage } from '../utils/storage';
import './SettingsView.css';

const SettingsView = () => {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [pinState, setPinState] = useState({ old: '', new: '' });
  const fileInputRef = useRef(null);

  useEffect(() => {
    setSettings(storage.getSettings());
  }, []);

  const handleSave = () => {
    storage.saveSettings(settings);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  const handleLanguageToggle = (lang) => {
    const next = { ...settings, language: lang };
    setSettings(next);
    i18n.changeLanguage(lang);
    storage.saveSettings(next);
  };

  const handleExport = () => {
    storage.exportData();
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await storage.importData(file);
      window.location.reload();
    } catch (err) {
      alert('Error: Invalid file format.');
    }
  };

  const handleReset = () => {
    if(confirm(t('confirm_reset'))) {
      storage.clearAll();
      window.location.reload();
    }
  };

  const handlePinChange = () => {
    if (settings.pinCode && pinState.old !== settings.pinCode) {
      alert(t('invalid_pin'));
      return;
    }
    if (pinState.new.length < 4) {
      alert('PIN must be at least 4 digits');
      return;
    }
    setSettings({ ...settings, pinCode: pinState.new, authMethod: 'pin' });
    setPinState({ old: '', new: '' });
    alert('PIN updated! Click save to finalize.');
  };

  const downloadRecovery = () => {
    const text = `RECOVERY INFO\n\nPIN: ${settings.pinCode}\nCode: ${settings.securityCode}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recovery.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="view-container fadeIn">
      <div className={`save-toast-global ${showSuccess ? 'show' : ''}`}>
        <div className="toast-content">
          <Check size={18} />
          <span>{t('save_success')}</span>
        </div>
      </div>

      <header className="view-header">
        <h1 className="view-title">{t('settings')}</h1>
        <p className="view-subtitle">{t('settings_subtitle')}</p>
      </header>

      <div className="settings-content-layout">
        <div className="settings-main-stack">
          {/* Profile */}
          <section className="settings-card glass">
            <div className="card-head">
              <div className="icon-wrapper"><User size={20} /></div>
              <h2>{t('profile')}</h2>
            </div>
            <div className="card-body">
              <div className="premium-field">
                <label>{t('your_name')}</label>
                <input 
                  type="text" 
                  value={settings.userName || ''} 
                  onChange={(e) => setSettings({...settings, userName: e.target.value})}
                  placeholder="..."
                />
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section className="settings-card glass">
            <div className="card-head">
              <div className="icon-wrapper"><Globe size={20} /></div>
              <h2>{t('preferences')}</h2>
            </div>
            <div className="card-body">
              <div className="premium-field">
                <label>{t('language')}</label>
                <div className="language-selector-group">
                  <button 
                    className={`lang-option ${settings.language === 'tr' ? 'active' : ''}`}
                    onClick={() => handleLanguageToggle('tr')}
                  >
                    Türkçe
                  </button>
                  <button 
                    className={`lang-option ${settings.language === 'en' ? 'active' : ''}`}
                    onClick={() => handleLanguageToggle('en')}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="settings-card glass">
            <div className="card-head">
              <div className="icon-wrapper"><Lock size={20} /></div>
              <h2>{t('secure_app')}</h2>
            </div>
            <div className="card-body">
              <div className="pin-change-box">
                <div className="premium-field">
                  <label>{t('current_pin')}</label>
                  <input 
                    type="password" 
                    value={pinState.old}
                    onChange={(e) => setPinState({...pinState, old: e.target.value})}
                    placeholder="••••"
                  />
                </div>
                <div className="premium-field">
                  <label>{t('new_pin')}</label>
                  <input 
                    type="password" 
                    value={pinState.new}
                    onChange={(e) => setPinState({...pinState, new: e.target.value})}
                    placeholder="••••"
                  />
                </div>
                <button className="inline-action-btn" onClick={handlePinChange}>{t('update_pin')}</button>
              </div>

              <div className="recovery-info-box">
                <div className="recovery-text">
                  <h3><Key size={16} /> {t('recovery_code')}</h3>
                  <code>{settings.securityCode || '---'}</code>
                </div>
                <button className="action-btn-premium outline" onClick={downloadRecovery}>
                  <Download size={18} />
                  <span>{t('download_code')}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Data Management */}
          <section className="settings-card glass">
            <div className="card-head">
              <div className="icon-wrapper"><Shield size={20} /></div>
              <h2>{t('security_data')}</h2>
            </div>
            <div className="card-body">
              <div className="action-item">
                <div className="action-text">
                  <h3>{t('export')}</h3>
                  <p>{t('export_desc')}</p>
                </div>
                <button className="action-btn-premium" onClick={handleExport}>
                  <Download size={18} />
                </button>
              </div>

              <div className="action-item">
                <div className="action-text">
                  <h3>{t('import')}</h3>
                  <p>{t('import_desc')}</p>
                </div>
                <button className="action-btn-premium outline" onClick={() => fileInputRef.current.click()}>
                  <Upload size={18} />
                </button>
                <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".json" onChange={handleImport} />
              </div>

              <div className="action-item danger">
                <div className="action-text">
                  <h3>{t('reset_system')}</h3>
                  <p>{t('confirm_reset')}</p>
                </div>
                <button className="action-btn-premium red" onClick={handleReset}>
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </section>
        </div>

        <aside className="settings-sidebar-info">
          <section className="info-card glass">
            <Info size={24} className="info-icon" />
            <h3>Vision Journal Desktop</h3>
            <div className="version-tag">v2.0.8</div>
            <p>{t('vision_subtitle')}</p>
          </section>

          <div className="sticky-save-panel">
            <button className="premium-save-btn-large" onClick={handleSave}>
              <Save size={20} />
              <span>{t('save')}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SettingsView;
