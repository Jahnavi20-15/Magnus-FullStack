
import { useState } from "react";

function AutocompleteFeature() {
  const suggestions = [
    "Java",
    "JavaScript",
    "Python",
    "React",
    "Angular",
    "Node.js",
    "MongoDB",
    "MySQL",
    "HTML",
    "CSS",
    "Data Science",
    "Machine Learning",
    "Artificial Intelligence",
    "C++",
    "C"
  ];

  const [value, setValue] = useState("");
  const [selected, setSelected] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(value.trim().toLowerCase())
  );

  const handleChange = (event) => {
    setValue(event.target.value);
    setSelected("");
    setShowSuggestions(true);
  };

  const handleSelect = (item) => {
    setValue(item);
    setSelected(item);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setValue("");
    setSelected("");
    setShowSuggestions(false);
  };

  return (
    <div className="autocomplete-page">
      <h1>Autocomplete</h1>

      <div className="autocomplete-card">
        <h2>Search Technologies</h2>

        <p>Start typing to see matching suggestions.</p>

        <div className="autocomplete-input-wrapper">
          <input
            type="text"
            value={value}
            onChange={handleChange}
            onFocus={() => {
              if (value.trim()) {
                setShowSuggestions(true);
              }
            }}
            placeholder="Type a technology..."
            autoComplete="off"
            aria-label="Search technologies"
          />

          {value && (
            <button type="button" onClick={handleClear}>
              Clear
            </button>
          )}

          {showSuggestions && value.trim() && (
            <ul className="suggestion-list">
              {filteredSuggestions.length > 0 ? (
                filteredSuggestions.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item)}
                    >
                      {item}
                    </button>
                  </li>
                ))
              ) : (
                <li className="no-suggestions">
                  No suggestions found
                </li>
              )}
            </ul>
          )}
        </div>

        {selected && (
          <div className="selected-suggestion">
            Selected technology: <strong>{selected}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

export default AutocompleteFeature;
