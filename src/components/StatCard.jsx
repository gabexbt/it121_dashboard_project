import React from 'react';

const StatCard = ({ label, value, icon: Icon }) => {
  return (
    <div className="bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between shadow-soft hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start mb-6">
        <div className="bg-accent/10 p-2.5 rounded-xl group-hover:bg-accent group-hover:shadow-lg group-hover:shadow-accent/20 transition-all duration-300">
          {Icon && <Icon className="w-5 h-5 text-accent group-hover:text-white transition-colors" />}
        </div>
        <div className="flex items-center gap-1.5 bg-accent/5 text-accent text-[10px] font-bold px-2 py-1 rounded-full border border-accent/10">
          <span className="w-1 h-1 rounded-full bg-accent animate-pulse"></span>
          LIVE
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] mb-1">{label}</span>
        <span className="text-2xl font-bold tracking-tight text-primary font-mono">{value}</span>
      </div>
    </div>
  );
};

export default StatCard;
