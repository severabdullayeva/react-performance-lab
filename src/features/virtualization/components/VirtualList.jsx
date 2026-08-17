import React, { useCallback, useMemo, useState } from "react";
import { generateData } from "../../../data/data";
import { useVirtualization } from "../hooks/useVirtualization";

import "./VirtualList.css";

const ITEM_HEIGHT = 50;
const CONTAINER_HEIGHT = 500;
const MAX_ITEMS = 2000;
const PAGE_SIZE = 100;

const VirtualList = () => {
  const allData = useMemo(() => generateData(MAX_ITEMS), []);

  const [data, setData] = useState(() => allData.slice(0, PAGE_SIZE));

  const loadMore = useCallback(() => {
    setData((prev) => {
      if (prev.length >= MAX_ITEMS) return prev;

      const nextLength = Math.min(prev.length + PAGE_SIZE, MAX_ITEMS);

      return allData.slice(0, nextLength);
    });
  }, [allData]);

  const { handleScroll, visibleItems, startIndex } = useVirtualization(
    data,
    ITEM_HEIGHT,
    CONTAINER_HEIGHT,
    loadMore,
  );

  return (
    <div className="container" onScroll={handleScroll}>
      <div className="spacer" style={{ height: data.length * ITEM_HEIGHT }}>
        <div
          className="visible-wrapper"
          style={{
            transform: `translateY(${startIndex * ITEM_HEIGHT}px)`,
          }}
        >
          {visibleItems.map((item) => (
            <div key={item.id} className="item" style={{ height: ITEM_HEIGHT }}>
              {item.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VirtualList;
