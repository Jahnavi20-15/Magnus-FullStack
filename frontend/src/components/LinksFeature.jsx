
import { useState } from "react";

function LinksFeature() {
  const websites = [
    { name: "Google", url: "https://www.google.com/" },
    { name: "YouTube", url: "https://www.youtube.com/" },
    { name: "GitHub", url: "https://github.com/" },
    { name: "React Documentation", url: "https://react.dev/" },
  ];

  const [selectedLink, setSelectedLink] = useState("");

  const visitWebsite = () => {
    if (!selectedLink) {
      alert("Please select a website first.");
      return;
    }

    const website = websites.find(
      (item) => item.name === selectedLink
    );

    if (website) {
      window.location.href = website.url;
    }
  };

  return (
    <div className="links-page">
      <h1>Links</h1>

      <div className="links-card">
        <h2>Select a Website</h2>

        <select
          value={selectedLink}
          onChange={(e) => setSelectedLink(e.target.value)}
        >
          <option value="">-- Select Website --</option>

          {websites.map((website) => (
            <option key={website.name} value={website.name}>
              {website.name}
            </option>
          ))}
        </select>

        <button onClick={visitWebsite}>
          Visit Website
        </button>

        {selectedLink && (
          <div className="link-result">
            <p>Selected Website: {selectedLink}</p>
            <p>Click Visit Website to open the original website.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default LinksFeature;
