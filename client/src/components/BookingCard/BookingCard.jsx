import React from 'react';
import { Calendar, Clock, CreditCard, AlertTriangle, CheckCircle, XCircle, DollarSign } from 'lucide-react';
import { formatDateReadable, formatCurrency } from '../../utils/formatters';

const BookingCard = ({ booking, onCancel, isCancelling = false }) => {
  const isConfirmed = booking.bookingStatus === 'Confirmed';
  const isCancelled = booking.bookingStatus === 'Cancelled';
  const isCompleted = booking.bookingStatus === 'Completed';

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-700/80 shadow-md space-y-4">
      {/* Header with Title & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
        <div>
          <span className="text-xs uppercase font-semibold text-brand-400 tracking-wider">
            {booking.service?.category || 'Wellness Program'}
          </span>
          <h3 className="text-lg font-bold text-white mt-0.5">
            {booking.service?.title || 'Senior Service'}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {isConfirmed && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              Confirmed
            </span>
          )}
          {isCancelled && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center gap-1.5">
              <XCircle className="w-3.5 h-3.5" />
              Cancelled
            </span>
          )}
          {isCompleted && (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" />
              Completed
            </span>
          )}
        </div>
      </div>

      {/* Booking Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
        <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <Calendar className="w-4 h-4 text-brand-400 shrink-0" />
          <div>
            <span className="text-xs text-slate-400 block">Scheduled Date</span>
            <span className="font-semibold text-slate-200">
              {formatDateReadable(booking.slot?.date)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <Clock className="w-4 h-4 text-brand-400 shrink-0" />
          <div>
            <span className="text-xs text-slate-400 block">Time Slot</span>
            <span className="font-semibold text-slate-200">{booking.slot?.time}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <CreditCard className="w-4 h-4 text-brand-400 shrink-0" />
          <div>
            <span className="text-xs text-slate-400 block">Payment Method</span>
            <span className="font-semibold text-slate-200">{booking.paymentMethod}</span>
          </div>
        </div>
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-bold text-white">
            Total: {formatCurrency(booking.service?.price || 0)}
          </span>
          <span className="text-xs text-slate-400 border-l border-slate-700 pl-2 ml-1">
            Status: <strong className={booking.paymentStatus === 'Paid' ? 'text-emerald-400' : 'text-amber-400'}>{booking.paymentStatus}</strong>
          </span>
        </div>

        {isConfirmed && onCancel && (
          <button
            onClick={() => onCancel(booking._id)}
            disabled={isCancelling}
            className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
