import React from 'react';

const DashboardCard = ({ title, value, subtitle, icon: Icon, color = 'brand' }) => {
  const colorMap = {
    brand: 'bg-brand-500/20 text-brand-400 border-brand-500/30',
    emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    amber: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    indigo: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
    rose: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-700/80 shadow-md flex items-center justify-between">
      <div className="space-y-1">
        <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">{title}</span>
        <h3 className="text-3xl font-extrabold text-white">{value}</h3>
        {subtitle && <p className="text-xs text-slate-400 font-medium">{subtitle}</p>}
      </div>

      {Icon && (
        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${colorMap[color] || colorMap.brand}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
};

export default DashboardCard;
