import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './Heatmap.css';

const Heatmap = ({ entries }) => {
  const { t } = useTranslation();
  
  const grid = useMemo(() => {
    const cells = [];
    const today = new Date();
    const totalDays = 53 * 7; 
    
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      // Always use normalized format for matching
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      const dateStr = `${day}.${month}.${year}`;
      
      const count = entries.filter(e => e.date === dateStr).length;
      
      let level = 'level-0';
      if (count === 1) level = 'level-1';
      else if (count === 2) level = 'level-2';
      else if (count === 3) level = 'level-3';
      else if (count >= 4) level = 'level-4';

      cells.push({
        date: dateStr,
        level,
        count
      });
    }
    return cells;
  }, [entries]);

  const months = ['jan', 'feb', 'mar', 'apr', 'may_short', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  return (
    <div className="heatmap-wrapper">
      <div className="heatmap-grid-container">
        <div className="heatmap-labels-y">
          <span>{t('mon')}</span>
          <span>{t('wed')}</span>
          <span>{t('fri')}</span>
        </div>
        <div className="heatmap-main-grid">
          {grid.map((cell, idx) => (
            <div 
              key={idx} 
              className={`heatmap-cell ${cell.level}`}
              title={`${cell.date}: ${cell.count} ${t('journal')}`}
            />
          ))}
        </div>
      </div>
      <div className="heatmap-footer">
        <div className="heatmap-months-row">
          {months.map(m => <span key={m}>{t(m)}</span>)}
        </div>
        <div className="heatmap-legend">
          <span>{t('less')}</span>
          <div className="legend-cells">
            <div className="legend-cell level-0" />
            <div className="legend-cell level-1" />
            <div className="legend-cell level-2" />
            <div className="legend-cell level-3" />
            <div className="legend-cell level-4" />
          </div>
          <span>{t('more')}</span>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;
