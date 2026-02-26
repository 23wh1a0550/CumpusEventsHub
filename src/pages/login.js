import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    if (!form.role || !form.email || !form.password) {
      setMessage("⚠ All fields are required");
      return;
    }

    // Extract name from email (temporary logic)
    const user = {
      name: form.email.split("@")[0],
      role: form.role,
    };

    // Store in localStorage
    localStorage.setItem("user", JSON.stringify(user));

    setMessage("✅ Logged in successfully!");

    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <select name="role" onChange={handleChange}>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
          <option value="host">Event Host</option>
        </select>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />

        <button onClick={handleLogin}>Login</button>

        {message && <p className="message">{message}</p>}

        <p className="signup-text">
          New user?{" "}
          <span onClick={() => navigate("/signup")}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

export default Login;