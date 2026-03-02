import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const navigate = useNavigate()
  const [isSignIn, setIsSignIn] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const backendUrl = import.meta.env.VITE_BACKEND_URL //|| "http://localhost:5000"


//   user register 
 const userRegister = async () => {
  try{
  const {data} = await axios.post(`${backendUrl}/api/user/register`,formData,{ withCredentials: true });
  

  alert(data.message)
  if(data.success=== true){
    navigate('/blog')
    // save token to localstorage
    localStorage.setItem('token', data.token);
  }

  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
};
//   user login 
 const userLogin = async () => {
  try{
  const {data} = await axios.post(`${backendUrl}/api/user/login`,formData,
    { withCredentials: true });

    // console.log(data)
    alert(data.message)

    if(data.success=== true){
      localStorage.setItem('token', data.token);
      navigate('/blog')
  }
  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
};



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (!isSignIn) {
      await userRegister();
    } else {
      await userLogin();
    }
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>{isSignIn ? "Sign In" : "Sign Up"}</h2>

      <form onSubmit={handleSubmit}>
        {!isSignIn && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <br /><br />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="user@user.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="User001"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">
          {isSignIn ? "Sign In" : "Sign Up"}
        </button>
      </form>

      <br />

      <button onClick={() => setIsSignIn(!isSignIn)}>
        {isSignIn
          ? "Switch to Sign Up"
          : "Switch to Sign In"}
      </button>
    </div>
  );
};

export default Home;