import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import DashboardCard from '../../components/DashboardCard/DashboardCard';
import BookingCard from '../../components/BookingCard/BookingCard';
import Loader from '../../components/Loader/Loader';
import { dashboardService } from '../../services/dashboardService';
import { bookingService } from '../../services/bookingService';
import { formatCurrency, formatDateReadable } from '../../utils/formatters';
import { Calendar, CheckCircle2, DollarSign, Clock, PlusCircle, CreditCard, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchDashboard = async () => {
    try {
      const res = await dashboardService.getDashboardData();
      if (res.success) {
        setData(res);
      }
    } catch (err) {
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this slot booking?')) return;
    setCancellingId(bookingId);
    try {
      const res = await bookingService.cancelBooking(bookingId);
      if (res.success) {
        toast.success('Booking cancelled and slot capacity released.');
        fetchDashboard();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <Loader text="Loading client dashboard metrics..." />
      </DashboardLayout>
    );
  }

  const { stats, upcomingBookings = [], pastBookings = [], payments = [] } = data || {};

  return (
    <DashboardLayout>
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Client Dashboard</h1>
          <p className="text-xs text-slate-400">Overview of your wellness sessions, payments, and appointments</p>
        </div>
        <Link
          to="/book-slot"
          className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-400 text-slate-950 font-bold text-sm shadow-lg shadow-brand-500/20 flex items-center gap-2 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          Book New Slot
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Bookings"
          value={stats?.totalBookings || 0}
          subtitle="All-time sessions"
          icon={Calendar}
          color="brand"
        />
        <DashboardCard
          title="Upcoming"
          value={stats?.confirmedBookingsCount || 0}
          subtitle="Active slots scheduled"
          icon={Clock}
          color="amber"
        />
        <DashboardCard
          title="Completed"
          value={stats?.completedBookingsCount || 0}
          subtitle="Finished therapy sessions"
          icon={CheckCircle2}
          color="emerald"
        />
        <DashboardCard
          title="Total Spent"
          value={formatCurrency(stats?.totalSpent || 0)}
          subtitle="Prepaid payments"
          icon={DollarSign}
          color="indigo"
        />
      </div>

      {/* Upcoming Bookings Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-brand-400" />
            Upcoming Scheduled Appointments ({upcomingBookings.length})
          </h2>
        </div>

        {upcomingBookings.length === 0 ? (
          <div className="glass-card p-8 rounded-2xl text-center space-y-3 text-slate-400">
            <p className="text-sm font-semibold">You have no upcoming appointments scheduled.</p>
            <Link
              to="/book-slot"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-500 text-slate-950 font-bold text-xs"
            >
              Book a Slot Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingBookings.map((b) => (
              <BookingCard
                key={b._id}
                booking={b}
                onCancel={handleCancelBooking}
                isCancelling={cancellingId === b._id}
              />
            ))}
          </div>
        )}
      </div>

      {/* Payment History Section */}
      <div className="space-y-4 pt-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-indigo-400" />
          Recent Payment History
        </h2>

        {payments.length === 0 ? (
          <div className="glass-card p-6 rounded-2xl text-center text-xs text-slate-400">
            No payment history recorded yet.
          </div>
        ) : (
          <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-900/80 text-xs uppercase font-bold text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Transaction ID</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Method</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {payments.slice(0, 5).map((p) => (
                    <tr key={p._id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs text-brand-300">
                        {p.transactionId}
                      </td>
                      <td className="px-6 py-4 font-semibold text-white">
                        {p.booking?.service?.title || 'Wellness Program'}
                      </td>
                      <td className="px-6 py-4 text-xs font-medium">{p.method}</td>
                      <td className="px-6 py-4 font-bold text-white">
                        {formatCurrency(p.amount)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            p.status === 'Completed'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
