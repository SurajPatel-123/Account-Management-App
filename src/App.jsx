import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Account from "./Components/Account";
import Login from "./Components/Login";
import User from "./Components/User";
import './App.css';
import { Link } from "react-router-dom";
// Helper functions for authentication
const getUsers = () => JSON.parse(localStorage.getItem("users") || "[]");
const getCurrentUser = () => {
  const id = localStorage.getItem("currentUser");
  if (!id) return null;
  return getUsers().find((u) => u.email === id) || null;
};
const logout = () => localStorage.removeItem("currentUser");

// Protected Route component
const PrivateRoute = ({ children }) => {
  const user = getCurrentUser();
  return user ? children : <Navigate to="/login" />;
};

// Navbar (simple, no Bootstrap)
const Navbar = () => {
  const user = getCurrentUser();
  return (
    <nav style={styles.navbar}>
      <Link style={styles.logo} to="/">Account App</Link>
      <div>
        {user ? (
          <>
            <Link to="/account" style={styles.link}>Account</Link>
            <button
              onClick={() => {
                logout();
                window.location.href = "/login";
              }}
              style={styles.logout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/user" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#eee",
    padding: "10px 20px",
  },
  logo: { textDecoration: "none", color: "#000", fontWeight: "bold" },
  link: {
    marginLeft: "10px",
    textDecoration: "none",
    color: "blue",
  },
  logout: {
    marginLeft: "10px",
    background: "red",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
  },
};

function App() {
  return (
   <BrowserRouter>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<h3>Welcome to Account Management App</h3>} />
          <Route path="/login" element={<Login />} />
          <Route path="/user" element={<User />} />
          <Route
            path="/account"
            element={
              <PrivateRoute>
                <Account />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
      </BrowserRouter>
    );
}

export default App;
