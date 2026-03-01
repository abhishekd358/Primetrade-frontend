import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav style={{display: "flex",justifyContent: "space-between",alignItems: "center",padding: "15px 40px",backgroundColor: "#1f2937",color: "white"
      }}>
      <h2 onClick={()=>navigate('/')}>MyBlog</h2>

      <div>
        <button
          onClick={() => navigate("/admin-login")}
        >
          Admin Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;