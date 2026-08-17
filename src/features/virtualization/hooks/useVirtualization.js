import { useState, useMemo, useCallback } from "react";

const BUFFER = 5;
const THRESHOLD = 200;

export const useVirtualization = (
  data,
  itemHeight,
  containerHeight,
  onLoadMore
) => {
  const [scrollTop, setScrollTop] = useState(0);

  const handleScroll = useCallback(
    (e) => {
      const { scrollTop, scrollHeight, clientHeight } = e.target;

      if (scrollTop + clientHeight >= scrollHeight - THRESHOLD) {
        onLoadMore();
      }

      requestAnimationFrame(() => {
        setScrollTop(scrollTop);
      });
    },
    [onLoadMore]
  );

  const startIndex = useMemo(
    () => Math.floor(scrollTop / itemHeight),
    [scrollTop, itemHeight]
  );

  const visibleCount = useMemo(
    () => Math.ceil(containerHeight / itemHeight),
    [containerHeight, itemHeight]
  );

  const endIndex = useMemo(
    () => startIndex + visibleCount + BUFFER,
    [startIndex, visibleCount]
  );

  const visibleItems = useMemo(() => {
    return data.slice(startIndex, endIndex);
  }, [data, startIndex, endIndex]);

  return {
    handleScroll,
    visibleItems,
    startIndex,
  };
};