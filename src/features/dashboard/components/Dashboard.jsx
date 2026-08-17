import React, { useState, useEffect, useMemo, useCallback } from "react";
import "./Dashboard.css";
import { weatherData } from "../../../data/weatherData";
import { Widget } from "./Widget";
const Dashboard = () => {
  const [data, setData] = useState(weatherData);

  const [filter, setFilter] = useState("all");

  const generateValues = () => {
    return Array.from({ length: 1000 }, () => Math.floor(Math.random() * 100));
  };

  const initialValues = useMemo(() => {
    return weatherData.reduce((acc, item) => {
      acc[item.id] = generateValues();
      return acc;
    }, {});
  }, []);

  const [values, setValues] = useState(initialValues);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prevData) =>
        prevData.map((item) => ({
          ...item,
          value: Math.floor(Math.random() * 100),
        })),
      );

      setValues((prevValues) => {
        const newValues = { ...prevValues };

        Object.keys(newValues).forEach((id) => {
          newValues[id] = [
            ...newValues[id].slice(1),
            Math.floor(Math.random() * 100),
          ];
        });

        return newValues;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      if (filter === "all") {
        return true;
      }
      if (filter === "high") {
        return item.value > 50;
      }
      if (filter === "low") {
        return item.value <= 50;
      }
    });
  }, [data, filter]);

  const summary = filteredData.length;

  const handleFilterChange = useCallback((e) => {
    setFilter(e.target.value);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="filter-section">
        <select
          value={filter}
          onChange={handleFilterChange}
          className="filter-select"
        >
          <option value="all">All</option>
          <option value="high">High</option>
          <option value="low">Low</option>
        </select>
        <p>Filtered widgets : {summary}</p>
      </div>
      <div className="widgets-container">
        {filteredData.map((item) => (
          <Widget
            key={item.id}
            title={item.title}
            value={item.value}
            unit={item.unit}
            values={values[item.id]}
          />
        ))}
      </div>
    </div>
  );
};
export default Dashboard;
