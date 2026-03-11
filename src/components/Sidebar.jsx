import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">Stackly</h2>

      <nav>

        <NavLink to="/" end>🏠 Home</NavLink>

        <NavLink to="/about">ℹ️ About</NavLink>

        <NavLink to="/services">🛠 Services</NavLink>

        <NavLink to="/contact">📞 Contact</NavLink>

        <NavLink to="/profile">👤 Profile</NavLink>

        <NavLink to="/settings">⚙️ Settings</NavLink>

      </nav>

    </div>
  );
}

export default Sidebar;