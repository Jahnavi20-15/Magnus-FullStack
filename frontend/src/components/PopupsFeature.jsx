
import { useState } from "react";

function PopupsFeature() {
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const openPopup = (message) => {
    setPopupMessage(message);
    setShowPopup(true);
  };

  return (
    <div className="popups-page">
      <h1>Popups</h1>

      <div className="popups-card">
        <h2>Popup Examples</h2>
        <p>Click the buttons below to display different popup messages.</p>

        <div className="popup-buttons">
          <button onClick={() => openPopup("Welcome to Magnus!")}>
            Simple Popup
          </button>

          <button onClick={() => openPopup("Your details have been saved successfully.")}>
            Success Popup
          </button>

          <button onClick={() => openPopup("Are you sure you want to continue?")}>
            Confirmation Popup
          </button>
        </div>
      </div>

      {showPopup && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div
            className="popup-box"
            onClick={(event) => event.stopPropagation()}
          >
            <h2>Notification</h2>
            <p>{popupMessage}</p>

            <button onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PopupsFeature;
