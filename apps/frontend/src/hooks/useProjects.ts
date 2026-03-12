'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { QUERY_KEYS } from '@/lib/constants';
import type { Project } from '@/types';

// Fallback demo data for development / when API is unavailable
const DEMO_PROJECTS: Project[] = [
  {
    id: 'proj_01',
    name: 'Marketing Website Q1 2025',
    status: 'completed',
    sourceLanguage: 'English',
    targetLanguages: ['Spanish', 'French', 'German', 'Japanese'],
    wordCount: 12400,
    translatedWordCount: 12400,
    createdAt: '2025-01-10T09:00:00Z',
    updatedAt: '2025-01-25T14:30:00Z',
    userId: 'user_01',
  },
  {
    id: 'proj_02',
    name: 'Mobile App Strings',
    status: 'in_progress',
    sourceLanguage: 'English',
    targetLanguages: ['Chinese', 'Korean', 'Arabic', 'Portuguese'],
    wordCount: 5800,
    translatedWordCount: 3200,
    createdAt: '2025-02-01T11:00:00Z',
    updatedAt: '2025-02-14T16:45:00Z',
    userId: 'user_01',
  },
  {
    id: 'proj_03',
    name: 'Legal Terms of Service',
    status: 'pending',
    sourceLanguage: 'English',
    targetLanguages: ['German', 'French'],
    wordCount: 8200,
    translatedWordCount: 0,
    createdAt: '2025-03-05T08:30:00Z',
    updatedAt: '2025-03-05T08:30:00Z',
    userId: 'user_01',
  },
  {
    id: 'proj_04',
    name: 'Product Documentation v2',
    status: 'draft',
    sourceLanguage: 'English',
    targetLanguages: ['Italian', 'Dutch'],
    wordCount: 3200,
    translatedWordCount: 0,
    createdAt: '2025-04-01T10:00:00Z',
    updatedAt: '2025-04-01T10:00:00Z',
    userId: 'user_01',
  },
  {
    id: 'proj_05',
    name: 'Email Campaign Spring 2025',
    status: 'completed',
    sourceLanguage: 'English',
    targetLanguages: ['Spanish', 'French'],
    wordCount: 1800,
    translatedWordCount: 1800,
    createdAt: '2025-04-10T13:00:00Z',
    updatedAt: '2025-04-15T09:20:00Z',
    userId: 'user_01',
  },
];

export function useProjects() {
  const queryClient = useQueryClient();

  const {
    data: projects = [],
    isLoading,
    error,
    refetch,
  } = useQuery<Project[]>({
    queryKey: QUERY_KEYS.PROJECTS,
    queryFn: async () => {
      try {
        return await apiClient.get<Project[]>('/projects');
      } catch {
        // Return demo data if API is unavailable
        return DEMO_PROJECTS;
      }
    },
    staleTime: 30_000,
  });

  const createProject = useMutation({
    mutationFn: (data: Partial<Project>) =>
      apiClient.post<Project>('/projects', data),
    onSuccess: (newProject) => {
      queryClient.setQueryData<Project[]>(QUERY_KEYS.PROJECTS, (old = []) => [
        newProject,
        ...old,
      ]);
    },
  });

  const deleteProject = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/projects/${id}`),
    onSuccess: (_, deletedId) => {
      queryClient.setQueryData<Project[]>(QUERY_KEYS.PROJECTS, (old = []) =>
        old.filter((p) => p.id !== deletedId)
      );
    },
  });

  return {
    projects,
    isLoading,
    error,
    refetch,
    createProject,
    deleteProject,
  };
}
