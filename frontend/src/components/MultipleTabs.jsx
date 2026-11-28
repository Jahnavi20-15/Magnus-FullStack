
import { useState } from "react";

function MultipleTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Plan to Succeed",
      content: (
        <>
          <h2>Congratulations!</h2>
          <p>
            You are in the best place to learn the technologies for JOB.
            Please strictly follow the plan for the first 45 days to see
            the unbelievable results.
          </p>
          <p>
            You must UNLEARN to LEARN new things every day as technologies
            are changing faster than ever and because the old rules will
            no longer apply...and so your old knowledge is. It's time for
            us to think beyond.
          </p>
          <p>
            It's not just learning technologies, also you learn how to use
            your knowledge and experience to get a job in less than 100 days.
          </p>
        </>
      )
    },
    {
      title: "UnLearning",
      content: (
        <>
          <h2>UnLearning</h2>
          <p>
            Unlearning is the process of realizing that something which we
            learned earlier is incorrect, ineffective, or obsolete, admitting
            it and deciding to erase such bad conditioning and misconceptions
            from our mind for good.
          </p>
          <p>
            It is the process of exploring what we have stored in our system
            and deleting all the unnecessary data. It is the process of
            saying bye to an old, obsolete, and outdated paradigm and
            embracing a new paradigm and willingly undergoing a paradigm shift.
          </p>
          <p>
            Unfortunately, we are controlled by myths which do not allow us
            to open our eyes to reality.
          </p>
        </>
      )
    },
    {
      title: "Ways of Unlearning",
      content: (
        <>
          <h2>Ways of Unlearning</h2>
          <p>
            The first step towards becoming an “unlearned” is not just to
            have a thirst for knowledge but to question our knowledge.
            Discussing our knowledge with those who are competent in a
            particular field, being challenged constantly, and being ready
            to be proved wrong will help us understand whether what we have
            learned is still relevant or obsolete.
          </p>
          <p>
            It is also important to question one’s belief system and check
            whether we are treating myths as scientific facts.
          </p>
          <p>
            The next important step is to take steps to develop creative
            and critical thinking.
          </p>
        </>
      )
    }
  ];

  return (
    <div className="multiple-tabs-page">
      <h1>Multiple Tabs</h1>

      <div className="tabs-container">
        <div className="tabs-header">
          {tabs.map((tab, index) => (
            <button
              key={tab.title}
              className={`tab-button ${
                activeTab === index ? "active-tab" : ""
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab.title}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {tabs[activeTab].content}
        </div>
      </div>
    </div>
  );
}

export default MultipleTabs;
