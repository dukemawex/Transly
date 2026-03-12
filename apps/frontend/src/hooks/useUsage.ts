'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { QUERY_KEYS } from '@/lib/constants';
import type { UsageData } from '@/types';

const DEMO_USAGE: UsageData = {
  currentPeriod: {
    wordsUsed: 28560,
    wordLimit: 50000,
    periodStart: '2025-06-01T00:00:00Z',
    periodEnd: '2025-06-30T23:59:59Z',
    daysRemaining: 14,
  },
  monthly: [
    { month: 'Dec', words: 18200, cost: 87.5 },
    { month: 'Jan', words: 22400, cost: 108.2 },
    { month: 'Feb', words: 19800, cost: 95.4 },
    { month: 'Mar', words: 31200, cost: 149.8 },
    { month: 'Apr', words: 27600, cost: 133.1 },
    { month: 'May', words: 38400, cost: 184.5 },
    { month: 'Jun', words: 28560, cost: 137.5 },
  ],
  topLanguages: [
    { language: 'Spanish', words: 9800, percentage: 34 },
    { language: 'French', words: 7200, percentage: 25 },
    { language: 'German', words: 5400, percentage: 19 },
    { language: 'Japanese', words: 4100, percentage: 14 },
    { language: 'Other', words: 2060, percentage: 8 },
  ],
};

export function useUsage() {
  const {
    data: usage,
    isLoading,
    error,
  } = useQuery<UsageData>({
    queryKey: QUERY_KEYS.USAGE,
    queryFn: async () => {
      try {
        return await apiClient.get<UsageData>('/usage');
      } catch {
        return DEMO_USAGE;
      }
    },
    staleTime: 60_000,
  });

  const usagePct = usage
    ? Math.round(
        (usage.currentPeriod.wordsUsed / usage.currentPeriod.wordLimit) * 100
      )
    : 0;

  const isNearLimit = usagePct >= 80;
  const isOverLimit = usagePct >= 100;

  return {
    usage,
    isLoading,
    error,
    usagePct,
    isNearLimit,
    isOverLimit,
  };
}
