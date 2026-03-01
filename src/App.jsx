import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";

function App() {
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminPanel />} />

      </Routes>
    {/* <Footer/> */}
    </>
  );
}

export default App;