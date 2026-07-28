import "./Button.css";

export default function Button({ children, onClick, type = "button", variant = "primary" }) {
  return (
    <button type={type} onClick={onClick} className={`custom-btn ${variant}`}>
      {children}
    </button>
  );
}
