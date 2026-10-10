import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

const REFRESH_THRESHOLD = 76;
const MIN_REFRESH_MS = 480;

export function usePullToRefresh(
  selector: string,
  refresh: () => Promise<void>,
  onRefreshingChange?: (refreshing: boolean) => void,
) {
  const [pullDistance, setPullDistance] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [indicatorVisible, setIndicatorVisible] = useState(false);
  const startY = useRef<number | null>(null);
  const distance = useRef(0);
  const settleTimer = useRef<number | null>(null);

  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(selector);
    if (!scroller) return;

    const scheduleIndicatorHide = () => {
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => {
        setIndicatorVisible(false);
        settleTimer.current = null;
      }, 220);
    };
    const reset = () => {
      startY.current = null;
      distance.current = 0;
      setPullDistance(0);
      scheduleIndicatorHide();
    };
    const onTouchStart = (event: TouchEvent) => {
      if (scroller.scrollTop <= 0 && !refreshing) {
        startY.current = event.touches[0]?.clientY ?? null;
      }
    };
    const onTouchMove = (event: TouchEvent) => {
      if (startY.current === null) return;
      if (scroller.scrollTop > 0) {
        reset();
        return;
      }
      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined) return;
      const nextDistance = Math.max(0, currentY - startY.current);
      distance.current = Math.min(112, nextDistance);
      setPullDistance(distance.current);
      if (distance.current > 0) {
        if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
        setIndicatorVisible(true);
      }
      if (nextDistance > 8) event.preventDefault();
    };
    const onTouchEnd = () => {
      const shouldRefresh = distance.current >= REFRESH_THRESHOLD;
      startY.current = null;
      distance.current = 0;
      if (!shouldRefresh) {
        reset();
        return;
      }
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
      setIndicatorVisible(true);
      setRefreshing(true);
      onRefreshingChange?.(true);
      setPullDistance(REFRESH_THRESHOLD);
      sfx("bloom");
      const refreshStartedAt = Date.now();
      void refresh()
        .catch(() => undefined)
        .finally(() => {
          const remaining = Math.max(0, MIN_REFRESH_MS - (Date.now() - refreshStartedAt));
          window.setTimeout(() => {
            setRefreshing(false);
            onRefreshingChange?.(false);
            setPullDistance(0);
            scheduleIndicatorHide();
          }, remaining);
        });
    };

    scroller.addEventListener("touchstart", onTouchStart, { passive: true });
    scroller.addEventListener("touchmove", onTouchMove, { passive: false });
    scroller.addEventListener("touchend", onTouchEnd, { passive: true });
    scroller.addEventListener("touchcancel", reset, { passive: true });
    return () => {
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchmove", onTouchMove);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("touchcancel", reset);
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current);
    };
  }, [onRefreshingChange, refresh, refreshing, selector]);

  return { pullDistance, refreshing, indicatorVisible };
}
