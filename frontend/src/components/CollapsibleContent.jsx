
import { useState } from "react";

function CollapsibleContent() {
  const [openSections, setOpenSections] = useState([0]);

  const sections = [
    {
      title: "Plan to Succeed",
      content:
        "Follow a consistent learning plan, practice daily, and focus on developing the skills required for your career."
    },
    {
      title: "UnLearning",
      content:
        "UnLearning means identifying outdated knowledge, correcting misconceptions, and accepting new ideas."
    },
    {
      title: "Ways of UnLearning",
      content:
        "Question what you know, discuss ideas with experienced people, accept feedback, and develop creative and critical thinking."
    }
  ];

  const toggleSection = (index) => {
    setOpenSections((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  return (
    <div className="collapsible-page">
      <h1>Collapsible Content</h1>

      <div className="collapsible-card">
        <h2>Learning Content</h2>

        {sections.map((section, index) => (
          <div className="collapsible-item" key={index}>
            <button
              className="collapsible-header"
              onClick={() => toggleSection(index)}
              aria-expanded={openSections.includes(index)}
            >
              <span>{section.title}</span>
              <span>
                {openSections.includes(index) ? "−" : "+"}
              </span>
            </button>

            {openSections.includes(index) && (
              <div className="collapsible-content">
                <p>{section.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CollapsibleContent;
