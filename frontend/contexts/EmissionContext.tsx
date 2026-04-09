import React, { createContext, useContext, useState, useCallback } from 'react';
import { apiFetch } from '@/lib/api';
import { useAuth } from './AuthContext';

interface MonthlySummary {
  totalCo2e: number;
  totalSaved: number;
  totalProduced: number;
}

interface CategoryData {
  category: string;
  totalKg: number;
}

interface EmissionContextType {
  monthlySummary: MonthlySummary | null;
  categoryData: CategoryData[];
  isLoading: boolean;
  refresh: () => Promise<void>;
}

const EmissionContext = createContext<EmissionContextType>({
  monthlySummary: null,
  categoryData: [],
  isLoading: false,
  refresh: async () => {},
});

export function EmissionProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [monthlySummary, setMonthlySummary] = useState<MonthlySummary | null>(null);
  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    setIsLoading(true);
    try {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth() + 1;

      const [summaryRes, categoryRes] = await Promise.all([
        apiFetch(`/analytics/monthly-summary?userId=${user.id}&year=${year}&month=${month}`, {}, true),
        apiFetch(`/analytics/by-category?userId=${user.id}&year=${year}&month=${month}`, {}, true),
      ]);

      setMonthlySummary(summaryRes);
      setCategoryData(categoryRes);
    } catch (err) {
      console.error('Failed to fetch emission data:', err);
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  return (
    <EmissionContext.Provider value={{ monthlySummary, categoryData, isLoading, refresh }}>
      {children}
    </EmissionContext.Provider>
  );
}

export const useEmission = () => useContext(EmissionContext);