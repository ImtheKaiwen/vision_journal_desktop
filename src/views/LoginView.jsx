import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Lock, ChevronRight, Key } from 'lucide-react';
import { storage } from '../utils/storage';
import './LoginView.css';

const LoginView = ({ onLogin }) => {
  const { t } = useTranslation();
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [isRecovery, setIsRecovery] = useState(false);
  const [recoveryCode, setRecoveryCode] = useState('');

  const settings = storage.getSettings();

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    if (pin === settings.pinCode) {
      onLogin();
    } else {
      setError(t('invalid_pin'));
      setPin('');
    }
  };

  const handleRecovery = (e) => {
    if (e) e.preventDefault();
    if (recoveryCode === settings.securityCode) {
      alert(t('recovery_success'));
      onLogin();
    } else {
      setError(t('invalid_recovery'));
      setRecoveryCode('');
    }
  };

  return (
    <div className="login-layout fadeIn">
      <div className="login-card glass">
        <div className="login-header">
          <div className="lock-icon-box">
            {isRecovery ? <Key size={32} /> : <Lock size={32} />}
          </div>
          <h2>{isRecovery ? t('recovery_mode') : t('login_title')}</h2>
          <p>{isRecovery ? t('recovery_input_desc') : t('login_desc')}</p>
        </div>

        {!isRecovery ? (
          <form className="login-form" onSubmit={handleLogin}>
            <div className="pin-input-area">
              <input
                type="password"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                autoFocus
              />
            </div>
            {error && <div className="login-error">{error}</div>}
            <button className="login-submit-btn" type="submit">
              <span>{t('login_btn')}</span>
              <ChevronRight size={20} />
            </button>
            <button className="forgot-btn" type="button" onClick={() => { setIsRecovery(true); setError(''); }}>
              {t('forgot_password')}
            </button>
          </form>
        ) : (
          <form className="login-form" onSubmit={handleRecovery}>
            <div className="pin-input-area">
              <input
                type="text"
                value={recoveryCode}
                onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                placeholder={t('security_code_title')}
                autoFocus
              />
            </div>
            {error && <div className="login-error">{error}</div>}
            <button className="login-submit-btn" type="submit">
              <span>{t('reset_login_btn')}</span>
              <ChevronRight size={20} />
            </button>
            <button className="forgot-btn" type="button" onClick={() => { setIsRecovery(false); setError(''); }}>
              {t('back_to_login')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginView;
