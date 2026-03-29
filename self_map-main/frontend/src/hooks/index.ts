/**
 * Custom React Hooks
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../services/api';
import type { Club, InterestProfile, Registration, MatchResult, Notification } from '../types';

// Hook for fetching data with loading and error states
export function useApi<T>(
  fetcher: () => Promise<T>,
  dependencies: any[] = [],
  initialData?: T
) {
  const [data, setData] = useState<T | undefined>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);
        const result = await fetcher();
        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, dependencies);

  return { data, loading, error, refetch: () => fetchData() };
}

// Hook for student data
export function useStudent(studentId: string) {
  return useApi(() => api.getStudent(studentId), [studentId]);
}

// Hook for student interest profile
export function useInterestProfile(studentId: string) {
  return useApi(() => api.getInterestProfile(studentId), [studentId]);
}

// Hook for clubs
export function useClubs(params?: {
  category?: string;
  searchKeyword?: string;
  minRating?: number;
  page?: number;
  pageSize?: number;
}) {
  const [clubs, setClubs] = useState<Club[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchClubs() {
      try {
        setLoading(true);
        setError(null);
        const result = await api.getClubs(params);
        if (!cancelled) {
          setClubs(Array.isArray(result) ? result : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchClubs();

    return () => {
      cancelled = true;
    };
  }, [params?.category, params?.searchKeyword, params?.minRating, params?.page, params?.pageSize]);

  return { clubs, loading, error, refetch: () => fetchClubs() };
}

// Hook for recommendations
export function useRecommendations(studentId: string, limit: number = 10) {
  return useApi(() => api.getRecommendations(studentId, limit), [studentId, limit]);
}

// Hook for student registrations
export function useRegistrations(studentId: string, status?: string) {
  return useApi(() => api.getStudentRegistrations(studentId, status as any), [studentId, status]);
}

// Hook for notifications
export function useNotifications(studentId: string, unreadOnly: boolean = false) {
  return useApi(() => api.getNotifications(studentId, unreadOnly), [studentId, unreadOnly]);
}

// Hook for debouncing values
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// Hook for local storage
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      } catch (error) {
        console.error(error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue];
}

// Hook for modal state
export function useModal(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);

  return { isOpen, open, close, toggle };
}

// Hook for form state with validation
export function useForm<T extends Record<string, any>>(
  initialValues: T,
  validate?: (values: T) => Record<string, string> | null
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = useCallback((name: keyof T, value: any) => {
    setValues(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const handleBlur = useCallback((name: keyof T) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const validateForm = useCallback(() => {
    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  }, [values, validate]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    resetForm,
    isValid: Object.keys(errors).length === 0,
  };
}

// Hook for pagination
export function usePagination(totalItems: number, itemsPerPage: number = 10) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const goToPage = useCallback((page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  }, [totalPages]);

  const nextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const prevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const goToFirst = useCallback(() => {
    goToPage(1);
  }, [goToPage]);

  const goToLast = useCallback(() => {
    goToPage(totalPages);
  }, [totalPages, goToPage]);

  return {
    currentPage,
    totalPages,
    goToPage,
    nextPage,
    prevPage,
    goToFirst,
    goToLast,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
}

// Hook for boolean toggle
export function useToggle(initialValue: boolean = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => setValue(prev => !prev), []);

  return [value, toggle, setValue] as const;
}

// Hook for interval
export function useInterval(callback: () => void, delay: number | null) {
  const savedCallback = useRef(callback);

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// Hook for window size
export function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

// Hook for scroll position
export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState({
    x: window.pageXOffset,
    y: window.pageYOffset,
  });

  useEffect(() => {
    function handleScroll() {
      setScrollPosition({
        x: window.pageXOffset,
        y: window.pageYOffset,
      });
    }

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollPosition;
}

// Hook for copy to clipboard
export function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text: ', error);
    }
  }, []);

  return { copied, copy };
}

// Hook for fetch with retry
export function useFetchWithRetry<T>(
  fetcher: () => Promise<T>,
  maxRetries: number = 3,
  retryDelay: number = 1000
) {
  const [data, setData] = useState<T | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    let retryCount = 0;

    async function fetchWithRetry() {
      try {
        setLoading(true);
        setError(null);

        while (retryCount < maxRetries) {
          try {
            const result = await fetcher();
            if (!cancelled) {
              setData(result);
              setLoading(false);
              return;
            }
          } catch (err) {
            retryCount++;
            if (retryCount < maxRetries) {
              await new Promise(resolve => setTimeout(resolve, retryDelay * retryCount));
            } else {
              throw err;
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(err as Error);
          setLoading(false);
        }
      }
    }

    fetchWithRetry();

    return () => {
      cancelled = true;
    };
  }, [fetcher, maxRetries, retryDelay]);

  return { data, loading, error };
}

// Hook for async function with loading state
export function useAsyncFunction<T extends any[], R>(
  asyncFn: (...args: T) => Promise<R>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(
    async (...args: T): Promise<R | null> => {
      try {
        setLoading(true);
        setError(null);
        const result = await asyncFn(...args);
        return result;
      } catch (err) {
        setError(err as Error);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [asyncFn]
  );

  return { execute, loading, error, reset: () => setError(null) };
}

export default {
  useApi,
  useStudent,
  useInterestProfile,
  useClubs,
  useRecommendations,
  useRegistrations,
  useNotifications,
  useDebounce,
  useLocalStorage,
  useModal,
  useForm,
  usePagination,
  useToggle,
  useInterval,
  useWindowSize,
  useScrollPosition,
  useClipboard,
  useFetchWithRetry,
  useAsyncFunction,
};
