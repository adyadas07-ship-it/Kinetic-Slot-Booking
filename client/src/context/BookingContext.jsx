import React, { createContext, useState } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Prepaid'); // Prepaid or Cash on Delivery

  const resetBookingFlow = () => {
    setSelectedService(null);
    setSelectedDate('');
    setSelectedSlot(null);
    setPaymentMethod('Prepaid');
  };

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        setSelectedService,
        selectedDate,
        setSelectedDate,
        selectedSlot,
        setSelectedSlot,
        paymentMethod,
        setPaymentMethod,
        resetBookingFlow,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};
