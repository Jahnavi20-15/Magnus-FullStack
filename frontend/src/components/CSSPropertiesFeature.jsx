
import { useState } from "react";

function CSSPropertiesFeature() {
  const [textColor, setTextColor] = useState("#075e59");
  const [backgroundColor, setBackgroundColor] = useState("#edf3f2");
  const [fontSize, setFontSize] = useState(20);
  const [borderRadius, setBorderRadius] = useState(10);
  const [fontWeight, setFontWeight] = useState("normal");

  const resetStyles = () => {
    setTextColor("#075e59");
    setBackgroundColor("#edf3f2");
    setFontSize(20);
    setBorderRadius(10);
    setFontWeight("normal");
  };

  return (
    <div className="css-properties-page">
      <h1>CSS Properties</h1>

      <div className="css-properties-card">
        <h2>Customize CSS Properties</h2>
        <p>Change the options below and see the result instantly.</p>

        <div className="css-controls">
          <div className="css-control">
            <label>Text Color</label>
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
            />
          </div>

          <div className="css-control">
            <label>Background Color</label>
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
            />
          </div>

          <div className="css-control">
            <label>Font Size: {fontSize}px</label>
            <input
              type="range"
              min="12"
              max="40"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
            />
          </div>

          <div className="css-control">
            <label>Border Radius: {borderRadius}px</label>
            <input
              type="range"
              min="0"
              max="40"
              value={borderRadius}
              onChange={(e) => setBorderRadius(Number(e.target.value))}
            />
          </div>

          <div className="css-control">
            <label>Font Weight</label>
            <select
              value={fontWeight}
              onChange={(e) => setFontWeight(e.target.value)}
            >
              <option value="normal">Normal</option>
              <option value="bold">Bold</option>
            </select>
          </div>
        </div>

        <h3>Live Preview</h3>

        <div
          className="css-preview"
          style={{
            color: textColor,
            backgroundColor: backgroundColor,
            fontSize: `${fontSize}px`,
            borderRadius: `${borderRadius}px`,
            fontWeight: fontWeight
          }}
        >
          This is a sample text. Change CSS properties to see the effect!
        </div>

        <button className="css-reset-button" onClick={resetStyles}>
          Reset Properties
        </button>
      </div>
    </div>
  );
}

export default CSSPropertiesFeature;
