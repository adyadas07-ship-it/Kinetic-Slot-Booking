import React from 'react';
import { Clock, Users, CheckCircle, Ban } from 'lucide-react';

const SlotCard = ({ slot, onSelect, isSelected = false }) => {
  const isFullyBooked = slot.capacity <= 0 || !slot.available;

  return (
    <div
      onClick={() => !isFullyBooked && onSelect && onSelect(slot)}
      className={`relative rounded-xl p-4 transition-all duration-200 border cursor-pointer select-none flex flex-col justify-between ${
        isFullyBooked
          ? 'bg-slate-900/50 border-rose-900/40 text-slate-500 cursor-not-allowed opacity-75'
          : isSelected
          ? 'bg-brand-950/80 border-brand-400 ring-2 ring-brand-400/50 text-white shadow-lg shadow-brand-500/20'
          : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-500 text-slate-200 hover:bg-slate-800'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className={`w-4 h-4 ${isFullyBooked ? 'text-rose-400' : isSelected ? 'text-brand-400' : 'text-slate-400'}`} />
          <span className="font-bold text-base tracking-wide">{slot.time}</span>
        </div>

        {isSelected && !isFullyBooked && (
          <CheckCircle className="w-5 h-5 text-brand-400" />
        )}
      </div>

      <div className="mt-3 pt-2 border-t border-slate-700/50 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          <span>Capacity:</span>
        </div>

        {isFullyBooked ? (
          <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-bold flex items-center gap-1 border border-rose-500/30">
            <Ban className="w-3 h-3" />
            Fully Booked
          </span>
        ) : (
          <span className={`font-semibold ${slot.capacity === 1 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {slot.capacity} left
          </span>
        )}
      </div>
    </div>
  );
};

export default SlotCard;
