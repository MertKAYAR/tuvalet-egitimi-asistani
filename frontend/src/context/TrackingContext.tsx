import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface TrackingEntry {
  id: string;
  day: string;
  awake: string;
  asleep: string;
}

interface TrackingContextType {
  entries: TrackingEntry[];
  addEntry: (entry: Omit<TrackingEntry, 'id'>) => void;
}

const TrackingContext = createContext<TrackingContextType | undefined>(undefined);

export const TrackingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<TrackingEntry[]>([
    { id: '1', day: '1', awake: '0', asleep: '0' },
    { id: '2', day: '2', awake: '1', asleep: '0' },
  ]);

  const addEntry = (entry: Omit<TrackingEntry, 'id'>) => {
    const newEntry = { ...entry, id: Date.now().toString() };
    setEntries((prev) => [...prev, newEntry].sort((a, b) => Number(a.day) - Number(b.day)));
  };

  return (
    <TrackingContext.Provider value={{ entries, addEntry }}>
      {children}
    </TrackingContext.Provider>
  );
};

export const useTracking = () => {
  const context = useContext(TrackingContext);
  if (!context) {
    throw new Error('useTracking must be used within a TrackingProvider');
  }
  return context;
};
