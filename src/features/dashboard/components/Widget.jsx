import React, {useMemo} from "react";
import "./Widget.css";

const Widget = React.memo(function Widget({ title, value, unit, values }) {
  const chartValues = useMemo(() => {
    return values.slice(-10);
  }, [values]);
  return (
    <div className="widget">
      <h3>{title}</h3>
      <p>
        {value} {unit}
      </p>
      <div className="sparkline">
        {chartValues.map((item, index) => (
          <span
            key={index}
            className="sparkline-bar"
            style={{ height: `${item}%` }}
          />
        ))}
      </div>
    </div>
  );
});

export {Widget}