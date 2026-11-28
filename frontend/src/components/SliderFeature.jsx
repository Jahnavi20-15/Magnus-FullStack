
import { useState } from "react";

function SliderFeature() {
  const [value, setValue] = useState(50);

  const handleChange = (event) => {
    setValue(Number(event.target.value));
  };

  return (
    <div className="slider-page">
      <h1>Slider</h1>

      <div className="slider-card">
        <h2>Range Slider</h2>

        <p>Move the slider to change its value.</p>

        <div className="slider-value">
          Selected Value: <strong>{value}</strong>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={value}
          onChange={handleChange}
          className="range-slider"
        />

        <div className="slider-labels">
          <span>0</span>
          <span>100</span>
        </div>

        <div className="slider-progress">
          <div
            className="slider-progress-fill"
            style={{ width: `${value}%` }}
          />
        </div>

        <button
          className="slider-reset"
          onClick={() => setValue(50)}
        >
          Reset Slider
        </button>
      </div>
    </div>
  );
}

export default SliderFeature;
