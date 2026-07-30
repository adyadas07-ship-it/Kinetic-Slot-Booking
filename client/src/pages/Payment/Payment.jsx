import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import { CheckCircle2, CreditCard, ArrowRight, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

const Payment = () => {
  const location = useLocation();
  const paymentData = location.state?.payment;
  const bookingData = location.state?.booking;

  return (
    <MainLayout>
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="glass-card p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-white">Payment Successful</h1>
            <p className="text-xs text-slate-400">Your slot booking is confirmed and secured in MongoDB</p>
          </div>

          {paymentData && (
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-sm text-left">
              <div className="flex justify-between">
                <span className="text-slate-400">Transaction ID:</span>
                <span className="font-mono text-brand-300 text-xs font-bold">{paymentData.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Amount Paid:</span>
                <span className="font-bold text-white">{formatCurrency(paymentData.amount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Payment Method:</span>
                <span className="font-semibold text-white">{paymentData.method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Status:</span>
                <span className="font-bold text-emerald-400">{paymentData.status}</span>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-col gap-3">
            <Link
              to="/dashboard"
              className="w-full py-3.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              Go to Client Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/my-bookings"
              className="w-full py-3 rounded-xl border border-slate-700 text-slate-300 text-sm font-semibold hover:bg-slate-800"
            >
              View My Bookings
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Payment;
