const KEYS = {
  JOURNAL: 'vj_journal_entries',
  VISION: 'vj_vision_notes',
  STREAK: 'vj_streak_info',
  APP_SETTINGS: 'vj_app_settings',
};

const DEFAULT_SETTINGS = {
  userName: '',
  language: 'tr',
  theme: 'light',
  authMethod: 'none', // 'pin' | 'none'
  pinCode: null,
  securityCode: null,
  isOnboarded: false,
};

const getNormalizedDate = (date = new Date()) => {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
};

export const storage = {
  getSettings: () => {
    const raw = localStorage.getItem(KEYS.APP_SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  },
  saveSettings: (settings) => {
    const current = storage.getSettings();
    localStorage.setItem(KEYS.APP_SETTINGS, JSON.stringify({ ...current, ...settings }));
  },

  getVisions: () => {
    const raw = localStorage.getItem(KEYS.VISION);
    return raw ? JSON.parse(raw) : [];
  },
  saveVisions: (visions) => {
    localStorage.setItem(KEYS.VISION, JSON.stringify(visions));
  },

  getJournalEntries: () => {
    const raw = localStorage.getItem(KEYS.JOURNAL);
    return raw ? JSON.parse(raw) : [];
  },
  saveJournalEntries: (entries) => {
    localStorage.setItem(KEYS.JOURNAL, JSON.stringify(entries));
  },

  getStreak: () => {
    const raw = localStorage.getItem(KEYS.STREAK);
    return raw ? JSON.parse(raw) : { count: 0, lastDate: null };
  },
  updateStreak: () => {
    const today = getNormalizedDate();
    const streak = storage.getStreak();
    if (streak.lastDate === today) return streak;
    
    const yest = new Date();
    yest.setDate(yest.getDate() - 1);
    const yesterdayStr = getNormalizedDate(yest);
    
    let count = 1;
    if (streak.lastDate === yesterdayStr) count = (streak.count || 0) + 1;
    
    const next = { count, lastDate: today };
    localStorage.setItem(KEYS.STREAK, JSON.stringify(next));
    return next;
  },

  // Import/Export (Matching Mobile Logic Exactly)
  exportData: () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: 1,
      settings: storage.getSettings(),
      journalEntries: storage.getJournalEntries(),
      visionNotes: storage.getVisions(),
      streak: storage.getStreak()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vision_journal_backup_${getNormalizedDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importData: async (jsonFile) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          if (data.journalEntries) storage.saveJournalEntries(data.journalEntries);
          if (data.visionNotes) storage.saveVisions(data.visionNotes);
          if (data.settings) storage.saveSettings(data.settings);
          if (data.streak) localStorage.setItem(KEYS.STREAK, JSON.stringify(data.streak));
          resolve(true);
        } catch (err) {
          reject(err);
        }
      };
      reader.readAsText(jsonFile);
    });
  },

  getWordAnalysis: () => {
    const entries = storage.getJournalEntries();
    const words = {};
    entries.forEach(e => {
      const text = e.content.toLowerCase().replace(/[.,!?;:]/g, '');
      const splitted = text.split(/\s+/).filter(w => w.length > 3);
      splitted.forEach(w => words[w] = (words[w] || 0) + 1);
    });
    return {
      topWords: Object.entries(words).sort((a, b) => b[1] - a[1]).slice(0, 10)
    };
  },

  getActivityData: (locale = 'tr-TR') => {
    const entries = storage.getJournalEntries();
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = getNormalizedDate(d);
      const count = entries.filter(e => e.date === dateStr).length;
      last7Days.push({ 
        day: d.toLocaleDateString(locale, { weekday: 'short' }), 
        count 
      });
    }
    return last7Days;
  },

  clearAll: () => {
    localStorage.removeItem(KEYS.JOURNAL);
    localStorage.removeItem(KEYS.VISION);
    localStorage.removeItem(KEYS.STREAK);
    localStorage.removeItem(KEYS.APP_SETTINGS);
  }
};
