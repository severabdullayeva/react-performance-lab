
const FormField = ({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
}) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />

      {error && (
        <p className="error-message">{error}</p>
      )}

      {value && !error && (
        <p className="success-message">✓ Valid</p>
      )}
    </div>
  );
};

export { FormField };