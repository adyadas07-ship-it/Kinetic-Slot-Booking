import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import SlotCard from '../../components/SlotCard/SlotCard';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import PaymentModal from '../../components/PaymentModal/PaymentModal';
import Loader from '../../components/Loader/Loader';
import { serviceService } from '../../services/serviceService';
import { slotService } from '../../services/slotService';
import { bookingService } from '../../services/bookingService';
import { useBookings } from '../../hooks/useBookings';
import { useAuth } from '../../hooks/useAuth';
import { formatDateReadable, getTodayDateString } from '../../utils/formatters';
import { Calendar, Clock, CheckCircle2, ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const BookSlot = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const {
    selectedService,
    setSelectedService,
    selectedDate,
    setSelectedDate,
    selectedSlot,
    setSelectedSlot,
    resetBookingFlow,
  } = useBookings();

  const [step, setStep] = useState(1); // 1: Service, 2: Date & Slot, 3: Review & Payment
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Available dates for next 3 days
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    // Generate dates array for next 3 days
    const today = new Date();
    const datesArr = [];
    for (let i = 0; i < 3; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      datesArr.push(`${year}-${month}-${day}`);
    }
    setAvailableDates(datesArr);
    if (!selectedDate) {
      setSelectedDate(datesArr[0]);
    }
  }, []);

  // Fetch Services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await serviceService.getServices();
        if (res.success) {
          setServices(res.services);
          if (!selectedService && res.services.length > 0) {
            setSelectedService(res.services[0]);
          }
        }
      } catch (err) {
        toast.error('Failed to load services');
      } finally {
        setLoadingServices(false);
      }
    };

    fetchServices();
  }, []);

  // Fetch Slots when Date or Service changes
  useEffect(() => {
    const fetchSlots = async () => {
      if (!selectedService || !selectedDate) return;
      setLoadingSlots(true);
      try {
        const res = await slotService.getSlots(selectedDate, selectedService._id);
        if (res.success) {
          setSlots(res.slots);
          // If no slots exist, trigger generate api then refetch
          if (res.slots.length === 0) {
            await slotService.generateSlots();
            const reRes = await slotService.getSlots(selectedDate, selectedService._id);
            if (reRes.success) setSlots(reRes.slots);
          }
        }
      } catch (err) {
        console.error('Error loading slots:', err);
      } finally {
        setLoadingSlots(false);
      }
    };

    fetchSlots();
  }, [selectedService, selectedDate]);

  const handleConfirmBooking = async (paymentMethod) => {
    if (!isAuthenticated) {
      toast.error('Please login to finalize your slot booking');
      navigate('/login', { state: { from: '/book-slot' } });
      return;
    }

    try {
      const payload = {
        serviceId: selectedService._id,
        slotId: selectedSlot._id,
        paymentMethod,
      };

      const res = await bookingService.createBooking(payload);
      if (res.success) {
        toast.success(res.message || 'Slot booked successfully!');
        resetBookingFlow();
        setIsPaymentModalOpen(false);
        navigate('/my-bookings');
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Failed to book slot. It may be fully booked.';
      toast.error(errMsg);
    }
  };

  // Group slots into Morning and Afternoon
  const morningSlots = slots.filter((s) => s.time.includes('AM'));
  const afternoonSlots = slots.filter((s) => s.time.includes('PM'));

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Step Indicator Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Multi-Step Booking System</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Book Senior Wellness Slot</h1>
          <p className="text-sm text-slate-300">
            Real-time availability guaranteed by MongoDB Concurrency Engine
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="max-w-3xl mx-auto flex items-center justify-between relative px-4">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -translate-y-1/2 z-0" />

          {/* Step 1 */}
          <button
            onClick={() => setStep(1)}
            className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              step >= 1
                ? 'bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            <span>1. Service</span>
          </button>

          {/* Step 2 */}
          <button
            onClick={() => selectedService && setStep(2)}
            disabled={!selectedService}
            className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              step >= 2
                ? 'bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            <span>2. Date & Time</span>
          </button>

          {/* Step 3 */}
          <button
            onClick={() => selectedSlot && setStep(3)}
            disabled={!selectedSlot}
            className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              step === 3
                ? 'bg-brand-500 text-slate-950 shadow-md shadow-brand-500/20'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            <span>3. Payment</span>
          </button>
        </div>

        {/* STEP 1: Select Service */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Select Senior Wellness Program
            </h3>
            {loadingServices ? (
              <Loader text="Loading services catalog..." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {services.map((srv) => (
                  <ServiceCard
                    key={srv._id}
                    service={srv}
                    isSelected={selectedService?._id === srv._id}
                    onSelect={(s) => {
                      setSelectedService(s);
                      setSelectedSlot(null);
                    }}
                  />
                ))}
              </div>
            )}

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                disabled={!selectedService}
                className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 disabled:opacity-50 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all shadow-lg"
              >
                Continue to Select Slot
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Choose Date & Time Slot */}
        {step === 2 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setStep(1)}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1 font-semibold"
              >
                <ArrowLeft className="w-4 h-4" />
                Change Program ({selectedService?.title})
              </button>
            </div>

            {/* Date Selector Tabs */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-400" />
                Select Date (Next 3 Days Available)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {availableDates.map((dateStr, idx) => (
                  <button
                    key={dateStr}
                    onClick={() => {
                      setSelectedDate(dateStr);
                      setSelectedSlot(null);
                    }}
                    className={`p-4 rounded-2xl border text-center transition-all ${
                      selectedDate === dateStr
                        ? 'bg-brand-950/80 border-brand-400 ring-2 ring-brand-400/40 text-white font-bold'
                        : 'glass-card border-slate-700/80 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="block text-xs uppercase text-brand-400 font-bold">
                      {idx === 0 ? 'Today' : idx === 1 ? 'Tomorrow' : 'Day After'}
                    </span>
                    <span className="text-base font-extrabold block text-white mt-0.5">
                      {formatDateReadable(dateStr)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Slots Grid */}
            <div className="space-y-6 pt-4 border-t border-slate-800">
              {loadingSlots ? (
                <Loader text="Fetching live slot availability..." />
              ) : (
                <div className="space-y-8">
                  {/* Morning Slots */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-400" />
                      Morning Session Slots
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {morningSlots.map((slot) => (
                        <SlotCard
                          key={slot._id}
                          slot={slot}
                          isSelected={selectedSlot?._id === slot._id}
                          onSelect={(s) => setSelectedSlot(s)}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Afternoon Slots */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-slate-300 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-indigo-400" />
                      Afternoon Session Slots
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {afternoonSlots.map((slot) => (
                        <SlotCard
                          key={slot._id}
                          slot={slot}
                          isSelected={selectedSlot?._id === slot._id}
                          onSelect={(s) => setSelectedSlot(s)}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 font-semibold text-sm hover:bg-slate-800"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!selectedSlot}
                className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 disabled:opacity-50 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all shadow-lg"
              >
                Review & Select Payment
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Booking Summary & Finalize */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto glass-card p-8 rounded-3xl border border-slate-700/80 space-y-6">
            <h3 className="text-2xl font-bold text-white">Booking Overview</h3>

            <div className="space-y-4 text-sm bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">Program Selected:</span>
                <span className="font-bold text-white text-base">{selectedService?.title}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">Scheduled Date:</span>
                <span className="font-semibold text-brand-300">
                  {formatDateReadable(selectedDate)}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">Session Time Slot:</span>
                <span className="font-semibold text-brand-300">{selectedSlot?.time}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-3">
                <span className="text-slate-400">Duration:</span>
                <span className="font-semibold text-white">{selectedService?.duration} Mins</span>
              </div>
              <div className="flex justify-between pt-1 text-lg font-bold">
                <span className="text-white">Total Session Fee:</span>
                <span className="text-brand-400">${selectedService?.price}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 rounded-xl border border-slate-700 text-slate-300 font-semibold text-sm hover:bg-slate-800"
              >
                Change Date / Time
              </button>
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    toast.error('Please login to continue with payment');
                    navigate('/login', { state: { from: '/book-slot' } });
                    return;
                  }
                  setIsPaymentModalOpen(true);
                }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-500 to-teal-400 text-slate-950 font-extrabold text-base shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" />
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {/* Payment Modal */}
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          onConfirm={handleConfirmBooking}
          service={selectedService}
          slot={selectedSlot}
          date={formatDateReadable(selectedDate)}
        />
      </div>
    </MainLayout>
  );
};

export default BookSlot;
