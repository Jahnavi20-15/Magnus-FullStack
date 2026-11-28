
import { useState } from "react";

function IFramesFeature() {
  const [selectedUrl, setSelectedUrl] = useState("https://example.com");
  const [customUrl, setCustomUrl] = useState("");
  const [iframeUrl, setIframeUrl] = useState("https://example.com");

  const loadWebsite = () => {
    const trimmedUrl = customUrl.trim();

    if (!trimmedUrl) {
      alert("Please enter a website URL.");
      return;
    }

    try {
      const url = new URL(
        /^https?:\/\//i.test(trimmedUrl)
          ? trimmedUrl
          : `https://${trimmedUrl}`
      );

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid protocol");
      }

      setIframeUrl(url.href);
      setSelectedUrl(url.href);
    } catch {
      alert("Please enter a valid website URL.");
    }
  };

  return (
    <div className="iframes-page">
      <h1>iFrames</h1>

      <div className="iframes-card">
        <h2>Website Inside an iFrame</h2>
        <p>
          An iFrame allows you to display another webpage inside your page.
          Some websites block iframe embedding.
        </p>

        <div className="iframe-controls">
          <button
            onClick={() => {
              setIframeUrl("https://example.com");
              setSelectedUrl("https://example.com");
            }}
          >
            Example Website
          </button>

          <button
            onClick={() => {
              setIframeUrl("https://www.wikipedia.org");
              setSelectedUrl("https://www.wikipedia.org");
            }}
          >
            Wikipedia
          </button>
        </div>

        <div className="iframe-custom">
          <input
            type="text"
            placeholder="Enter website URL"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
          />

          <button onClick={loadWebsite}>
            Load Website
          </button>
        </div>

        <div className="iframe-preview">
          <iframe
            title="Website Preview"
            src={iframeUrl}
            width="100%"
            height="400"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        <p className="iframe-current">
          Current URL: {selectedUrl}
        </p>
      </div>
    </div>
  );
}

export default IFramesFeature;
