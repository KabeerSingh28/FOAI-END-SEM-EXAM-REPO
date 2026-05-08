import { useEffect, useRef, useCallback } from 'react';
import { useStore } from '../store';
import { fetchISSLocation, fetchAstronauts, fetchReverseGeocoding } from '../services/api';
import { calculateDistance, calculateSpeed } from '../utils/haversine';
import { toast } from 'react-hot-toast';

export const useISSData = (pollingIntervalMs = 15000, isPollingEnabled = true) => {
  const { addPosition, setAstronauts, setIssError } = useStore();
  const timeoutRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchAndUpdate = useCallback(async () => {
    try {
      const pos = await fetchISSLocation();
      let speed = 0;
      const state = useStore.getState();
      const lastPos = state.positions[state.positions.length - 1];
      
      if (lastPos && lastPos.timestamp !== pos.timestamp) {
        const dist = calculateDistance(lastPos.lat, lastPos.lng, pos.lat, pos.lng);
        const timeDiff = pos.timestamp - lastPos.timestamp;
        speed = calculateSpeed(dist, timeDiff);
      } else if (lastPos && lastPos.timestamp === pos.timestamp) {
        // If API returned the same position, use previous speed
        speed = state.speedHistory[state.speedHistory.length - 1]?.speed || 0;
      }
      
      const place = await fetchReverseGeocoding(pos.lat, pos.lng);
      addPosition(pos, speed, place);
      setIssError(null);
    } catch (err: any) {
      console.error(err);
      setIssError(err.message || 'Error tracking ISS');
      toast.error('Failed to update ISS location');
    }
  }, [addPosition, setIssError]);

  const loadAstronauts = useCallback(async () => {
    const astros = await fetchAstronauts();
    setAstronauts(astros);
  }, [setAstronauts]);

  useEffect(() => {
    loadAstronauts();
  }, [loadAstronauts]);

  useEffect(() => {
    if (!isPollingEnabled) return;
    
    // Initial fetch if no positions
    if (useStore.getState().positions.length === 0) {
      fetchAndUpdate();
    }
    
    timeoutRef.current = setInterval(() => {
      fetchAndUpdate();
    }, pollingIntervalMs);
    
    return () => {
      if (timeoutRef.current) clearInterval(timeoutRef.current);
    };
  }, [pollingIntervalMs, isPollingEnabled, fetchAndUpdate]);

  return { forceRefresh: fetchAndUpdate };
};
