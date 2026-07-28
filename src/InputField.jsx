import "./InputField.css";

export default function InputField({ label, type = "text", value, onChange, placeholder, name }) {
  return (
    <div className="input-field-group">
      <label className="input-label">{label}</label>
      <input 
        type={type} 
        value={value} 
        onChange={onChange} 
        placeholder={placeholder} 
        name={name}
        className="input-element"
      />
    </div>
  );
}
