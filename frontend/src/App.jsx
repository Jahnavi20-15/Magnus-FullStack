
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import EmployeeManagement from "./EmployeeManagement";

import MultipleTabs from "./components/MultipleTabs";
import MenuFeature from "./components/MenuFeature";
import AutocompleteFeature from "./components/AutocompleteFeature";
import CollapsibleContent from "./components/CollapsibleContent";
import ImagesFeature from "./components/ImagesFeature";
import SliderFeature from "./components/SliderFeature";
import TooltipsFeature from "./components/TooltipsFeature";
import PopupsFeature from "./components/PopupsFeature";
import LinksFeature from "./components/LinksFeature";
import CSSPropertiesFeature from "./components/CSSPropertiesFeature";
import IFramesFeature from "./components/IFramesFeature";

import SettingsFeature from "./components/SettingsFeature";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">

        {/* Dashboard */}
        {activePage === "Dashboard" && (
          <EmployeeManagement />
        )}

        {/* Employee Management */}
        {activePage === "Employee Create" && (
          <EmployeeManagement />
        )}

        {activePage === "Employee Search" && (
          <EmployeeManagement />
        )}

        {/* More Menu Features */}
        {activePage === "Multiple Tabs" && (
          <MultipleTabs />
        )}

        {activePage === "Menu" && (
          <MenuFeature />
        )}

        {activePage === "Autocomplete" && (
          <AutocompleteFeature />
        )}

        {activePage === "Collapsible Content" && (
          <CollapsibleContent />
        )}

        {activePage === "Images" && (
          <ImagesFeature />
        )}

        {activePage === "Slider" && (
          <SliderFeature />
        )}

        {activePage === "Tooltips" && (
          <TooltipsFeature />
        )}

        {activePage === "Popups" && (
          <PopupsFeature />
        )}

        {activePage === "Links" && (
          <LinksFeature />
        )}

        {activePage === "CSS Properties" && (
          <CSSPropertiesFeature />
        )}

        {activePage === "iFrames" && (
          <IFramesFeature />
        )}

        {/* Settings with Help & Support */}
        {activePage === "Settings" && (
          <SettingsFeature />
        )}

      </main>
    </div>
  );
}

export default App;
