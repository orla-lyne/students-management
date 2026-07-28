import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "./UserContext";
import InputField from "./InputField";
import Button from "./Button";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();


    const loginError = login(email, password);
    if (loginError) {
      setError(loginError);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="login-page">
      <form onSubmit={handleSubmit} className="login-box">
        <h2>Teacher Login</h2>
        {error && <div className="form-error">{error}</div>}
        <InputField label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address" />
        <InputField label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password" />
        <Button type="submit">Login</Button>
      </form>
    </div>
  );
}
