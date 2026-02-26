import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    role: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!form.role || !form.name || !form.email || !form.password || !form.confirmPassword) {
      setMessage("⚠ All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("⚠ Passwords do not match");
      return;
    }

    setMessage("✅ Registered Successfully!");
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Sign Up</h2>

        <select name="role" onChange={handleChange}>
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="host">Event Host</option>
          <option value="admin">Admin</option>
        </select>

        <input name="name" type="text" placeholder="Full Name" onChange={handleChange} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} />

        <button onClick={handleRegister}>Register</button>

        {message && <p className="message">{message}</p>}

        <p className="login-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/")}>Login</span>
        </p>
      </div>
    </div>
  );
}

export default Signup;