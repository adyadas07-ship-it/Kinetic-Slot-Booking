import React, { useState } from 'react';
import { CreditCard, Banknote, ShieldCheck, CheckCircle2, Loader2, X } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const PaymentModal = ({ isOpen, onClose, onConfirm, service, slot, date }) => {
  const [method, setMethod] = useState('Prepaid');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !service || !slot) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate prepaid processing delay if Prepaid
    if (method === 'Prepaid') {
      await new Promise((res) => setTimeout(res, 1200));
    } else {
      await new Promise((res) => setTimeout(res, 400));
    }
    setIsProcessing(false);
    onConfirm(method);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl relative space-y-6 animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isProcessing}
          className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div>
          <span className="text-xs uppercase font-bold text-brand-400 tracking-wider">
            Step 4 of 4 • Payment Method
          </span>
          <h2 className="text-2xl font-bold text-white mt-1">Select Payment Option</h2>
          <p className="text-sm text-slate-300">
            Confirm your booking for <strong className="text-brand-300">{service.title}</strong>
          </p>
        </div>

        {/* Summary Card */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Date & Time:</span>
            <span className="font-semibold text-white">
              {date} @ {slot.time}
            </span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Service Duration:</span>
            <span className="font-semibold text-white">{service.duration} Mins</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-slate-800 text-base font-bold">
            <span className="text-white">Total Amount Due:</span>
            <span className="text-brand-400 text-xl">{formatCurrency(service.price)}</span>
          </div>
        </div>

        {/* Method Selection Options */}
        <div className="space-y-3">
          <label
            onClick={() => setMethod('Prepaid')}
            className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
              method === 'Prepaid'
                ? 'bg-brand-950/60 border-brand-400 ring-2 ring-brand-400/40 text-white'
                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">Prepaid Card / Digital Payment</h4>
                <p className="text-xs text-slate-400">Instant confirmation via secure online gateway</p>
              </div>
            </div>
            {method === 'Prepaid' && <CheckCircle2 className="w-5 h-5 text-brand-400" />}
          </label>

          <label
            onClick={() => setMethod('Cash on Delivery')}
            className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
              method === 'Cash on Delivery'
                ? 'bg-brand-950/60 border-brand-400 ring-2 ring-brand-400/40 text-white'
                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 text-slate-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-base text-white">Pay at Clinic / Cash on Delivery</h4>
                <p className="text-xs text-slate-400">Pay directly when arriving for your session</p>
              </div>
            </div>
            {method === 'Cash on Delivery' && <CheckCircle2 className="w-5 h-5 text-brand-400" />}
          </label>
        </div>

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-500 to-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processing Transaction...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Confirm & Book Slot ({formatCurrency(service.price)})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
