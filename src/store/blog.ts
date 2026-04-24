'use client';

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { Article } from '@/types';

interface BlogState {
  // Filters
  activeFilter: string;
  searchQuery: string;

  // Pagination
  page: number;
  limit: number;

  // Articles
  articles: Article[];
  total: number;
  isLoading: boolean;

  // Actions
  setFilter: (filter: string) => void;
  setSearch: (query: string) => void;
  setArticles: (articles: Article[], total: number) => void;
  loadMore: () => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

const initialState = {
  activeFilter: 'Todo',
  searchQuery: '',
  page: 1,
  limit: 6,
  articles: [],
  total: 0,
  isLoading: false,
};

export const useBlogStore = create<BlogState>()(
  devtools(
    (set) => ({
      ...initialState,

      setFilter: (filter) =>
        set({ activeFilter: filter, page: 1 }, false, 'blog/setFilter'),

      setSearch: (query) =>
        set({ searchQuery: query, page: 1 }, false, 'blog/setSearch'),

      setArticles: (articles, total) =>
        set({ articles, total }, false, 'blog/setArticles'),

      loadMore: () =>
        set((s) => ({ page: s.page + 1 }), false, 'blog/loadMore'),

      setLoading: (loading) =>
        set({ isLoading: loading }, false, 'blog/setLoading'),

      reset: () => set(initialState, false, 'blog/reset'),
    }),
    { name: 'UniQuiz/BlogStore' }
  )
);
