import React, { createContext, useContext, useState, useEffect } from 'react';
import { BookingFormData, GuestEntry, PlannerTask } from '../types';
import { weddingTasksData } from '../data/planners';

export interface SavedQuote {
  id: string;
  referenceCode: string;
  createdAt: string;
  eventType: string;
  branchName: string;
  venueName: string;
  guestCount: number;
  customerName: string;
  phone: string;
  subtotal: number;
  gstAmount: number;
  discountAmount: number;
  grandTotal: number;
  advanceAmount: number;
  remainingAmount: number;
}

interface BookingContextType {
  currentBooking: Partial<BookingFormData>;
  updateBooking: (data: Partial<BookingFormData>) => void;
  savedQuotes: SavedQuote[];
  saveQuote: (quote: SavedQuote) => void;
  tasks: PlannerTask[];
  toggleTask: (taskId: string) => void;
  eventCountdownDate: string;
  setEventCountdownDate: (date: string) => void;
  guests: GuestEntry[];
  addGuest: (guest: Omit<GuestEntry, 'id'>) => void;
  removeGuest: (id: string) => void;
}

const BookingContext = createContext<BookingContextType>({
  currentBooking: {},
  updateBooking: () => {},
  savedQuotes: [],
  saveQuote: () => {},
  tasks: [],
  toggleTask: () => {},
  eventCountdownDate: '',
  setEventCountdownDate: () => {},
  guests: [],
  addGuest: () => {},
  removeGuest: () => {},
});

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentBooking, setCurrentBooking] = useState<Partial<BookingFormData>>(() => {
    try {
      const saved = localStorage.getItem('sevents_current_booking');
      return saved ? JSON.parse(saved) : {
        eventType: 'Royal Luxury Weddings',
        branchId: 'hyderabad-gachibowli',
        guestCount: 500,
        estimatedBudget: 850000,
      };
    } catch {
      return {};
    }
  });

  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    try {
      const saved = localStorage.getItem('sevents_saved_quotes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [tasks, setTasks] = useState<PlannerTask[]>(() => {
    try {
      const saved = localStorage.getItem('sevents_planner_tasks');
      return saved ? JSON.parse(saved) : weddingTasksData;
    } catch {
      return weddingTasksData;
    }
  });

  const [eventCountdownDate, setEventCountdownDateState] = useState<string>(() => {
    return localStorage.getItem('sevents_countdown_date') || '2026-11-28';
  });

  const [guests, setGuests] = useState<GuestEntry[]>(() => {
    try {
      const saved = localStorage.getItem('sevents_guests');
      return saved ? JSON.parse(saved) : [
        { id: "g1", name: "Sample Guest — VIP Family Member", phone: "9876543210", category: "VIP", rsvpStatus: "Attending", plusOne: 2, dietaryPref: "Veg" },
        { id: "g2", name: "Sample Guest — Close Friend", phone: "9876543211", category: "Friends", rsvpStatus: "Attending", plusOne: 1, dietaryPref: "Non-Veg" }
      ];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('sevents_current_booking', JSON.stringify(currentBooking));
  }, [currentBooking]);

  useEffect(() => {
    localStorage.setItem('sevents_saved_quotes', JSON.stringify(savedQuotes));
  }, [savedQuotes]);

  useEffect(() => {
    localStorage.setItem('sevents_planner_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('sevents_countdown_date', eventCountdownDate);
  }, [eventCountdownDate]);

  useEffect(() => {
    localStorage.setItem('sevents_guests', JSON.stringify(guests));
  }, [guests]);

  const updateBooking = (data: Partial<BookingFormData>) => {
    setCurrentBooking(prev => ({ ...prev, ...data }));
  };

  const saveQuote = (quote: SavedQuote) => {
    setSavedQuotes(prev => [quote, ...prev]);
  };

  const toggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };

  const setEventCountdownDate = (date: string) => {
    setEventCountdownDateState(date);
  };

  const addGuest = (guest: Omit<GuestEntry, 'id'>) => {
    const newGuest: GuestEntry = {
      ...guest,
      id: `guest_${Date.now()}`
    };
    setGuests(prev => [...prev, newGuest]);
  };

  const removeGuest = (id: string) => {
    setGuests(prev => prev.filter(g => g.id !== id));
  };

  return (
    <BookingContext.Provider value={{
      currentBooking,
      updateBooking,
      savedQuotes,
      saveQuote,
      tasks,
      toggleTask,
      eventCountdownDate,
      setEventCountdownDate,
      guests,
      addGuest,
      removeGuest
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBookingContext = () => useContext(BookingContext);
