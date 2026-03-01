import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const backendUrl = import.meta.env.VITE_BACKEND_URL //|| "http://localhost:5000"

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/admin/login`,
        { email, password },
        { withCredentials: true }
      );

      if (data.success) {
        alert(data.message);
        navigate('/admin-dashboard')
      } else {
        alert(data.message);
      }

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Admin Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@admin.com"
          />
          <br /><br />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            placeholder="admin"
            onChange={(e) => setPassword(e.target.value)}
          />
          <br /><br />
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default AdminLogin;