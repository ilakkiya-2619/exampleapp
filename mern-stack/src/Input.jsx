function Input({ label, type, value, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}

export default Input;
