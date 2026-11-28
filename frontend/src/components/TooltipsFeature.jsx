
import { useState } from "react";

function TooltipsFeature() {
  const [message, setMessage] = useState("");

  return (
    <div className="tooltips-page">
      <h1>Tooltips</h1>

      <div className="tooltips-card">
        <h2>Tooltip Examples</h2>
        <p>Move your mouse over the buttons to see tooltips.</p>

        <div className="tooltip-buttons">
          <div className="tooltip-wrapper">
            <button onClick={() => setMessage("Home button selected")}>
              Home
            </button>
            <span className="tooltip-text">Go to Home</span>
          </div>

          <div className="tooltip-wrapper">
            <button onClick={() => setMessage("Profile button selected")}>
              Profile
            </button>
            <span className="tooltip-text">View your Profile</span>
          </div>

          <div className="tooltip-wrapper">
            <button onClick={() => setMessage("Settings button selected")}>
              Settings
            </button>
            <span className="tooltip-text">Open Settings</span>
          </div>

          <div className="tooltip-wrapper">
            <button onClick={() => setMessage("Help button selected")}>
              Help
            </button>
            <span className="tooltip-text">Get Help</span>
          </div>
        </div>

        {message && (
          <div className="tooltip-result">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default TooltipsFeature;
