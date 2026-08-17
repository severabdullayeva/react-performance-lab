import { useEffect } from "react";

const useDebouncedValidation = (value, validate, delay = 500) => {
  useEffect(() => {
    if (!value) {
      return;
    }

    const id = setTimeout(() => {
      validate(value);
    }, delay);

    return () => clearTimeout(id);
  }, [value, validate, delay]);
};

export { useDebouncedValidation };