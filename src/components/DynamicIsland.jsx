import React, { useState, useEffect } from 'react';
import './DynamicIsland.css';

const DynamicIsland = ({ state, children }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (state === 'expanded') {
      setIsExpanded(true);
      const timer = setTimeout(() => setIsExpanded(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className={`dynamic-island-container ${isExpanded ? 'expanded' : ''}`}>
      <div className="dynamic-island glass">
        {children || <div className="island-default">Vision Journal</div>}
      </div>
    </div>
  );
};

export default DynamicIsland;
