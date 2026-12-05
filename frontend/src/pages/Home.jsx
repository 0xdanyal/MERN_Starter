import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Home = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div>
      <h1>MERN Starter</h1>

      <p>Reusable MERN Stack Boilerplate</p>

      {isAuthenticated ? (
        <>
          <p>Welcome, {user.name}!</p>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <button onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
};

export default Home;