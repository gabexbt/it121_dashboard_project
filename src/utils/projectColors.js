export const getProjectColor = (projNum) => {
  const colors = {
    15: '#10b981', // Evergreen
    18: '#3b82f6', // Amber Wave
    22: '#f43f5e', // Rolling Tide
    25: '#8b5cf6'  // Starflight
  };
  return colors[projNum] || '#94a3b8';
};

export const getProjectTheme = (projNum) => {
  const themes = {
    15: { bg: '#ecfdf5', text: '#10b981', border: '#10b98120' },
    18: { bg: '#eff6ff', text: '#3b82f6', border: '#3b82f620' },
    22: { bg: '#fff1f2', text: '#f43f5e', border: '#f43f5e20' },
    25: { bg: '#f5f3ff', text: '#8b5cf6', border: '#8b5cf620' }
  };
  return themes[projNum] || { bg: '#f8fafc', text: '#64748b', border: '#e2e8f0' };
};
