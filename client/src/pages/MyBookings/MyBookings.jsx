import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import BookingCard from '../../components/BookingCard/BookingCard';
import Loader from '../../components/Loader/Loader';
import { bookingService } from '../../services/bookingService';
import { Calendar, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('All');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      const res = await bookingService.getMyBookings();
      if (res.success) {
        setBookings(res.bookings);
      }
    } catch (err) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(bookingId);
    try {
      const res = await bookingService.cancelBooking(bookingId);
      if (res.success) {
        toast.success('Booking cancelled successfully.');
        fetchBookings();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus === 'All') return true;
    return b.bookingStatus === filterStatus;
  });

  return (
    <DashboardLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h1 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-7 h-7 text-brand-400" />
            My Booked Sessions
          </h1>
          <p className="text-xs text-slate-400">View and manage your active, past, or cancelled wellness slots</p>
        </div>

        {/* Status Filters */}
        <div className="flex flex-wrap gap-2">
          {['All', 'Confirmed', 'Completed', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterStatus === status
                  ? 'bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Loader text="Loading your session bookings..." />
      ) : filteredBookings.length === 0 ? (
        <div className="glass-card p-12 rounded-2xl text-center space-y-2 text-slate-400">
          <p className="text-base font-semibold">No bookings found for the selected status.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => (
            <BookingCard
              key={b._id}
              booking={b}
              onCancel={handleCancelBooking}
              isCancelling={cancellingId === b._id}
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyBookings;
