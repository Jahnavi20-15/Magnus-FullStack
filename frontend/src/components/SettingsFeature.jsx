
import { useState } from "react";

function SettingsFeature() {
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [notifications, setNotifications] = useState(true);

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: ""
  });

  const [message, setMessage] = useState("");

  const [activeFaq, setActiveFaq] = useState(null);

  const [support, setSupport] = useState({
    name: "",
    email: "",
    message: ""
  });

  const faqs = [
    {
      question: "How can I create a new employee?",
      answer: "Open Employee Create, fill in the employee details, and click Save."
    },
    {
      question: "How can I search for an employee?",
      answer: "Open Employee Search and enter employee details to find a record."
    },
    {
      question: "Can I update employee information?",
      answer: "Yes. Find the employee, select Edit, update the details, and save."
    },
    {
      question: "How can I delete an employee?",
      answer: "Find the employee and click Delete. Confirm to remove the record."
    },
    {
      question: "Where can I find application settings?",
      answer: "Click Settings in the sidebar to manage your preferences."
    }
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    setMessage("Profile settings saved successfully!");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirm) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    if (password.newPassword.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    setMessage("Password form submitted successfully.");
    setPassword({
      current: "",
      newPassword: "",
      confirm: ""
    });
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    setMessage("Your support request has been submitted successfully!");

    setSupport({
      name: "",
      email: "",
      message: ""
    });
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setMessage("");
  };

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-card">

        <div className="settings-tabs">
          {[
            "Profile",
            "Account",
            "Notifications",
            "Password",
            "Help & Support"
          ].map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "settings-tab active"
                  : "settings-tab"
              }
              onClick={() => changeTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="settings-content">

          {/* PROFILE SETTINGS */}
          {activeTab === "Profile" && (
            <form onSubmit={handleProfileSave}>
              <h2>Profile Settings</h2>

              <label>Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                placeholder="Enter your full name"
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({ ...profile, email: e.target.value })
                }
                placeholder="Enter your email"
                required
              />

              <label>Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) =>
                  setProfile({ ...profile, phone: e.target.value })
                }
                placeholder="Enter your phone number"
              />

              <button type="submit">Save Profile</button>
            </form>
          )}

          {/* ACCOUNT SETTINGS */}
          {activeTab === "Account" && (
            <div>
              <h2>Account Settings</h2>
              <p>Manage your account preferences.</p>

              <label className="settings-checkbox">
                <input type="checkbox" defaultChecked />
                Enable account activity tracking
              </label>

              <label className="settings-checkbox">
                <input type="checkbox" defaultChecked />
                Allow personalized dashboard
              </label>
            </div>
          )}

          {/* NOTIFICATION SETTINGS */}
          {activeTab === "Notifications" && (
            <div>
              <h2>Notification Settings</h2>
              <p>Manage your notification preferences.</p>

              <label className="settings-checkbox">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) =>
                    setNotifications(e.target.checked)
                  }
                />
                Receive email notifications
              </label>

              <p>
                Notifications are currently:
                <strong>
                  {" "}{notifications ? "Enabled" : "Disabled"}
                </strong>
              </p>
            </div>
          )}

          {/* PASSWORD SETTINGS */}
          {activeTab === "Password" && (
            <form onSubmit={handlePasswordChange}>
              <h2>Change Password</h2>

              <label>Current Password</label>
              <input
                type="password"
                value={password.current}
                onChange={(e) =>
                  setPassword({ ...password, current: e.target.value })
                }
                required
              />

              <label>New Password</label>
              <input
                type="password"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({ ...password, newPassword: e.target.value })
                }
                required
              />

              <label>Confirm New Password</label>
              <input
                type="password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({ ...password, confirm: e.target.value })
                }
                required
              />

              <button type="submit">Update Password</button>
            </form>
          )}

          {/* HELP AND SUPPORT */}
          {activeTab === "Help & Support" && (
            <div className="settings-help">

              <h2>Frequently Asked Questions</h2>

              {faqs.map((faq, index) => (
                <div className="faq-item" key={index}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() =>
                      setActiveFaq(
                        activeFaq === index ? null : index
                      )
                    }
                  >
                    {faq.question}
                    <span>
                      {activeFaq === index ? "−" : "+"}
                    </span>
                  </button>

                  {activeFaq === index && (
                    <div className="faq-answer">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}

              <div className="support-contact">
                <h2>Contact Support</h2>
                <p>Send us your question or describe your issue.</p>

                <form
                  className="settings-support-form"
                  onSubmit={handleSupportSubmit}
                >
                  <label>Your Name</label>
                  <input
                    type="text"
                    value={support.name}
                    onChange={(e) =>
                      setSupport({ ...support, name: e.target.value })
                    }
                    placeholder="Enter your name"
                    required
                  />

                  <label>Email Address</label>
                  <input
                    type="email"
                    value={support.email}
                    onChange={(e) =>
                      setSupport({ ...support, email: e.target.value })
                    }
                    placeholder="Enter your email"
                    required
                  />

                  <label>Your Message</label>
                  <textarea
                    value={support.message}
                    onChange={(e) =>
                      setSupport({ ...support, message: e.target.value })
                    }
                    placeholder="Describe your issue"
                    rows="4"
                    required
                  />

                  <button type="submit">
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          )}

          {message && (
            <div className="settings-message">
              {message}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default SettingsFeature;
