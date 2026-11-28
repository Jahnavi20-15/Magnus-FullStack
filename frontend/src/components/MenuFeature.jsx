
import { useState } from "react";

function MenuFeature() {
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");
  const [message, setMessage] = useState("");

  const handleSelect = (item) => {
    setActiveItem(item);
    setMessage(`${item} selected`);
    setAccountOpen(false);
  };

  return (
    <div className="menu-feature-page">
      <h1>Menu</h1>

      <div className="menu-demo-card">
        <h2>Main Menu</h2>

        <button
          className={`menu-item ${activeItem === "Home" ? "selected" : ""}`}
          onClick={() => handleSelect("Home")}
        >
          <span>🏠 Home</span>
          <span>›</span>
        </button>

        <button
          className={`menu-item ${accountOpen ? "selected" : ""}`}
          onClick={() => setAccountOpen(!accountOpen)}
        >
          <span>👤 Account</span>
          <span>{accountOpen ? "⌃" : "⌄"}</span>
        </button>

        {accountOpen && (
          <div className="submenu">
            {["My Profile", "Login", "Logout"].map((item) => (
              <button
                key={item}
                className={
                  activeItem === item ? "submenu-selected" : ""
                }
                onClick={() => handleSelect(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        <button
          className={`menu-item ${
            activeItem === "Settings" ? "selected" : ""
          }`}
          onClick={() => handleSelect("Settings")}
        >
          <span>⚙️ Settings</span>
          <span>›</span>
        </button>

        <div className="menu-result">
          <h3>{activeItem}</h3>
          <p>{message || "Select an option from the menu."}</p>
        </div>
      </div>
    </div>
  );
}

export default MenuFeature;
