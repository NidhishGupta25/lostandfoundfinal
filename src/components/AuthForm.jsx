import React, { useState } from "react";
import "./AuthForm.css";

const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const endpoint = isLogin ? "login" : "register";
  const url = `http://localhost:5000/api/users/${endpoint}`;

  const payload = isLogin
    ? { email: formData.email, password: formData.password }
    : {
        fullname: formData.fullname,
        email: formData.email,
        password: formData.password,
      };

  if (!isLogin && formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("userInfo", JSON.stringify(data)); // Save token
      alert(isLogin ? "Login successful!" : "Registration successful!");
      window.location.href = "/"; // redirect to home
    } else {
      alert(data.message || "Error");
    }
  } catch (err) {
    console.error("Error:", err);
    alert("Error connecting to server");
  }
};


  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "100px",
      }}
    >
      <form className="form" onSubmit={handleSubmit}>
        <p className="titlee">{isLogin ? "Sign In" : "Register"}</p>
        <p className="message">
          {isLogin
            ? "Welcome back! Please sign in to continue."
            : "Signup now and get full access to our app."}
        </p>

        {!isLogin && (
          <div className="input-field">
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
              disabled={loading}
            />
            <label>Full Name</label>
          </div>
        )}

        <div className="input-field">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <label>Email</label>
        </div>

        <div className="input-field">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <label>Password</label>
        </div>

        {!isLogin && (
          <div className="input-field">
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              disabled={loading}
            />
            <label>Confirm Password</label>
          </div>
        )}

        <button className="submit" type="submit" disabled={loading}>
          {loading ? (isLogin ? "Signing In..." : "Registering...") : isLogin ? "Sign In" : "Register"}
        </button>

        <p className="signin">
          {isLogin ? (
            <>
              Don’t have an account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsLogin(false);
                }}
              >
                Register
              </a>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsLogin(true);
                }}
              >
                Sign In
              </a>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default AuthForm;
