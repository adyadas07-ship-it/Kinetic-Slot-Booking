import React from 'react';
import { Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const ServiceCard = ({ service, onSelect, isSelected = false }) => {
  return (
    <div
      className={`group relative rounded-2xl glass-card overflow-hidden transition-all duration-300 flex flex-col justify-between ${
        isSelected
          ? 'ring-2 ring-brand-400 bg-slate-800/90 shadow-lg shadow-brand-500/20'
          : 'glass-card-hover'
      }`}
    >
      <div>
        {/* Card Image Banner */}
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
          
          {/* Category Badge */}
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-950/80 text-brand-400 border border-brand-500/30 backdrop-blur-md">
            {service.category}
          </span>

          {/* Duration Badge */}
          <span className="absolute bottom-3 left-3 flex items-center gap-1 text-xs font-semibold text-slate-200 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            {service.duration} Mins
          </span>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3">
          <h3 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
            {service.title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
            {service.description}
          </p>
        </div>
      </div>

      {/* Footer Price & Action */}
      <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 flex items-center justify-between mt-4">
        <div>
          <span className="text-xs uppercase text-slate-400 block font-medium">Session Fee</span>
          <span className="text-2xl font-extrabold text-white">{formatCurrency(service.price)}</span>
        </div>

        <button
          onClick={() => onSelect && onSelect(service)}
          className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all ${
            isSelected
              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
              : 'bg-brand-500 hover:bg-brand-400 text-slate-950 shadow-md shadow-brand-500/20'
          }`}
        >
          {isSelected ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Selected
            </>
          ) : (
            <>
              Select Service
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
