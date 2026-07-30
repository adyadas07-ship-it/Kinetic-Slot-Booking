import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import { formatDateReadable } from '../../utils/formatters';
import { User, Mail, Phone, ShieldCheck, Calendar, CheckCircle } from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="pb-4 border-b border-slate-800">
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <User className="w-7 h-7 text-brand-400" />
            Client Account Profile
          </h1>
          <p className="text-xs text-slate-400">Personal details and account authentication security</p>
        </div>

        {/* Profile Card */}
        <div className="glass-card p-8 rounded-3xl border border-slate-700/80 shadow-2xl space-y-6 max-w-2xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-teal-400 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg shadow-brand-500/20">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30 mt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Senior Member ({user?.role})
              </span>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-slate-800 text-sm">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-400" />
                <span className="text-slate-400">Email Address</span>
              </div>
              <span className="font-semibold text-white">{user?.email}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-400" />
                <span className="text-slate-400">Phone Contact</span>
              </div>
              <span className="font-semibold text-white">{user?.phone}</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-brand-400" />
                <span className="text-slate-400">Member Since</span>
              </div>
              <span className="font-semibold text-white">
                {user?.createdAt ? formatDateReadable(user.createdAt.split('T')[0]) : 'Recent'}
              </span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-xs text-emerald-300">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>Your account is fully active and synchronized with KineticAge Slot Booking Engine.</span>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;
