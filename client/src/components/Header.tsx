import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import "../styles/header.css";

const Header = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/"); // or "/" if you prefer
  };

  return (
    <header className="header">
      <h2 className="logo" onClick={() => navigate("/")}>
        MyBlog
      </h2>

      {user && (
        <div className="header-right">
          <span className="username">Hi, {user.username}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
