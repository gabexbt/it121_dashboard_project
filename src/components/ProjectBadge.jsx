import React from 'react';

const ProjectBadge = ({ projNum, projName }) => {
  const colorMap = {
    15: { text: '#10b981', bg: '#ecfdf5' }, // Evergreen
    18: { text: '#3b82f6', bg: '#eff6ff' }, // Amber Wave
    22: { text: '#f43f5e', bg: '#fff1f2' }, // Rolling Tide
    25: { text: '#8b5cf6', bg: '#f5f3ff' }, // Starflight
  };

  const style = colorMap[projNum] || { text: '#64748b', bg: '#f1f5f9' };

  return (
    <span 
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border"
      style={{ 
        color: style.text, 
        backgroundColor: style.bg,
        borderColor: `${style.text}20` 
      }}
    >
      {projName}
    </span>
  );
};

export default ProjectBadge;
