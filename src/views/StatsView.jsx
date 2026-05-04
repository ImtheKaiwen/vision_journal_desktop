import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Activity, Star, Edit3, BarChart3, PieChart } from 'lucide-react';
import { storage } from '../utils/storage';
import Heatmap from '../components/Heatmap';
import './StatsView.css';

const StatsView = () => {
  const { t, i18n } = useTranslation();
  const [data, setData] = useState({
    journalCount: 0,
    visionCount: 0,
    streak: 0,
    completionRate: 0,
    topWords: [],
    activityData: []
  });

  const loadAll = () => {
    const journal = storage.getJournalEntries();
    const visions = storage.getVisions();
    const streak = storage.getStreak();
    const words = storage.getWordAnalysis();
    const locale = i18n.language === 'en' ? 'en-US' : 'tr-TR';
    const activity = storage.getActivityData(locale);
    
    const completion = visions.length > 0 ? Math.round((visions.filter(v => v.completed).length / visions.length) * 100) : 0;

    setData({
      journalCount: journal.length,
      visionCount: visions.length,
      streak: streak.count,
      completionRate: completion,
      topWords: words.topWords || [],
      activityData: activity || []
    });
  };

  useEffect(() => {
    loadAll();
  }, []);

  const maxActivity = useMemo(() => Math.max(...data.activityData.map(d => d.count), 1), [data.activityData]);

  return (
    <div className="view-container fadeIn">
      <header className="view-header">
        <h1 className="view-title">{t('stats')}</h1>
        <p className="view-subtitle">{t('stats_subtitle')}</p>
      </header>

      <div className="stats-main-dashboard">
        <section className="dashboard-section glass">
          <div className="section-head">
            <BarChart3 size={20} />
            <h2>{t('weekly_activity')}</h2>
          </div>
          <div className="activity-chart-container">
            {data.activityData.map((d, i) => (
              <div key={i} className="chart-col">
                <div className="bar-wrapper">
                  <div 
                    className="bar" 
                    style={{ height: `${(d.count / maxActivity) * 100}%` }}
                  >
                    <span className="bar-val">{d.count > 0 ? d.count : ''}</span>
                  </div>
                </div>
                <span className="bar-lbl">{d.day}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="quick-stats-grid-mini">
          <div className="mini-card glass">
            <div className="mini-icon-box"><Star size={24} /></div>
            <div className="m-info">
              <span className="m-val">%{data.completionRate}</span>
              <span className="m-lbl">{t('completed')}</span>
            </div>
          </div>
          <div className="mini-card glass">
            <div className="mini-icon-box"><Edit3 size={24} /></div>
            <div className="m-info">
              <span className="m-val">{data.journalCount}</span>
              <span className="m-lbl">{t('journal')}</span>
            </div>
          </div>
        </div>

        <section className="dashboard-section glass heatmap-full">
          <div className="section-head">
            <Activity size={20} />
            <h2>{t('yearly_activity')}</h2>
          </div>
          <div className="heatmap-container-premium">
            <Heatmap entries={storage.getJournalEntries()} />
          </div>
        </section>

        <section className="dashboard-section glass heatmap-full">
          <div className="section-head">
            <PieChart size={20} />
            <h2>{t('mind_map')}</h2>
          </div>
          <div className="word-cloud-premium">
            {data.topWords.length > 0 ? (
              data.topWords.map(([word, count], i) => (
                <div key={word} className="word-tag-premium" style={{ opacity: 1 - (i * 0.08) }}>
                  <span className="w-text">{word}</span>
                  <span className="w-count">{count}</span>
                </div>
              ))
            ) : (
              <p className="no-data-msg">{t('no_data')}</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default StatsView;
