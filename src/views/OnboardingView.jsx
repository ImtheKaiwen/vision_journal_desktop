import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, Globe, User, Shield, Key, Download, CheckCircle2 } from 'lucide-react';
import { storage } from '../utils/storage';
import './OnboardingView.css';

const OnboardingView = ({ onContinue }) => {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    userName: '',
    pinCode: '',
    securityCode: ''
  });

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  useEffect(() => {
    const code = Math.random().toString(36).substring(2, 12).toUpperCase();
    setFormData(prev => ({ ...prev, securityCode: code }));
  }, []);

  const downloadSecurityCode = () => {
    const text = `${t('recovery_file_header')}\n\n${t('recovery_file_user')}: ${formData.userName}\n${t('recovery_file_pin')}: ${formData.pinCode}\n${t('recovery_file_code')}: ${formData.securityCode}\n\n${t('recovery_file_footer')}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vision_journal_recovery_${formData.userName}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFinish = () => {
    storage.saveSettings({
      userName: formData.userName,
      pinCode: formData.pinCode,
      securityCode: formData.securityCode,
      language: i18n.language,
      authMethod: formData.pinCode ? 'pin' : 'none',
      isOnboarded: true
    });
    onContinue();
  };

  const currentLang = i18n.language || 'tr';
  const isTr = currentLang.startsWith('tr');
  const isEn = currentLang.startsWith('en');

  const steps = [
    {
      title: t('welcome'),
      subtitle: t('onboarding_desc'),
      icon: <Globe size={48} />,
      content: (
        <div className="onboarding-step-body">
          <label>{t('choose_lang')}</label>
          <div className="lang-grid">
            <button
              type="button"
              className={`lang-btn ${isTr ? 'active' : ''}`}
              onClick={() => handleLanguageChange('tr')}
            >
              Türkçe
            </button>
            <button
              type="button"
              className={`lang-btn ${isEn ? 'active' : ''}`}
              onClick={() => handleLanguageChange('en')}
            >
              English
            </button>
          </div>
        </div>
      )
    },
    {
      title: t('create_profile'),
      subtitle: t('create_profile_desc'),
      icon: <User size={48} />,
      content: (
        <div className="onboarding-step-body">
          <div className="premium-input-group">
            <label>{t('your_name')}</label>
            <input
              type="text"
              placeholder="..."
              value={formData.userName}
              onChange={(e) => setFormData(prev => ({ ...prev, userName: e.target.value }))}
              autoFocus
            />
          </div>
        </div>
      )
    },
    {
      title: t('secure_app'),
      subtitle: t('set_pin_hint'),
      icon: <Shield size={48} />,
      content: (
        <div className="onboarding-step-body">
          <div className="premium-input-group">
            <label>{t('pin_placeholder', 'PIN')}</label>
            <input
              type="password"
              maxLength={6}
              placeholder="••••••"
              value={formData.pinCode}
              onChange={(e) => setFormData(prev => ({ ...prev, pinCode: e.target.value.replace(/\D/g, '') }))}
            />
            <p className="hint">{t('skip_pin_hint')}</p>
          </div>
        </div>
      )
    },
    {
      title: t('recovery_code'),
      subtitle: t('recovery_desc'),
      icon: <Key size={48} />,
      content: (
        <div className="onboarding-step-body">
          <div className="security-code-box">
            <span className="code-label">{t('security_code_title')}</span>
            <span className="code-value">{formData.securityCode}</span>
          </div>
          <button type="button" className="download-code-btn" onClick={downloadSecurityCode}>
            <Download size={18} />
            <span>{t('download_code')}</span>
          </button>
          <p className="warning-text">{t('warning_download')}</p>
        </div>
      )
    }
  ];

  const currentStep = steps[step];

  return (
    <div className="onboarding-layout" style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="onboarding-card glass fadeIn" style={{ width: '100%', maxWidth: '500px' }}>
        <div className="onboarding-progress">
          {steps.map((_, i) => (
            <div key={i} className={`progress-dot ${i <= step ? 'active' : ''}`} />
          ))}
        </div>

        <div className="onboarding-header">
          <div className="step-icon">{currentStep.icon}</div>
          <h2>{currentStep.title}</h2>
          <p>{currentStep.subtitle}</p>
        </div>

        <div className="step-content-area">
          {currentStep.content}
        </div>

        <div className="onboarding-footer">
          {step < steps.length - 1 ? (
            <button
              type="button"
              className="onboarding-next-btn"
              disabled={step === 1 && !formData.userName}
              onClick={() => setStep(step + 1)}
            >
              <span>{t('continue')}</span>
              <ChevronRight size={20} />
            </button>
          ) : (
            <button type="button" className="onboarding-finish-btn" onClick={handleFinish}>
              <CheckCircle2 size={20} />
              <span>{t('finish_setup')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingView;
