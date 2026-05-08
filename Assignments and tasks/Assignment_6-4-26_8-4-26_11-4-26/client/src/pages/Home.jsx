import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    // If no token exists, kick them back to login
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="card">
      <h1 style={{ color: "#16a34a" }}>🎉 Congratulations!</h1>
      <p>You have successfully logged in using a secure JWT.</p>
      <button
        onClick={handleLogout}
        style={{ marginTop: "20px", background: "#dc2626" }}
      >
        Log Out
      </button>
    </div>
  );
};

export default Home;
