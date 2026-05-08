import { useEffect, useCallback } from 'react';
import { useStore } from '../store';
import { fetchNews } from '../services/api';
import { toast } from 'react-hot-toast';

const CACHE_DURATION_MS = 15 * 60 * 1000;

export const useNewsData = () => {
  const { articles, lastNewsFetch, setArticles, setNewsLoading, setNewsError } = useStore();

  const loadNews = useCallback(async (force = false) => {
    const now = Date.now();
    const isCacheValid = lastNewsFetch && (now - lastNewsFetch < CACHE_DURATION_MS);
    
    if (!force && isCacheValid && articles.length > 0) {
      return; // Use cache
    }
    
    setNewsLoading(true);
    try {
      const data = await fetchNews();
      setArticles(data);
      if (force) toast.success('News refreshed successfully');
    } catch (error: any) {
      setNewsError(error.message || 'Failed to fetch news');
      if (force) toast.error('Failed to refresh news');
    } finally {
      setNewsLoading(false);
    }
  }, [articles.length, lastNewsFetch, setArticles, setNewsLoading, setNewsError]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  return { refreshNews: () => loadNews(true) };
};
