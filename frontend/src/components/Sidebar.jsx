
function Sidebar({ activePage, onNavigate }) {
  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Employee Create", icon: "➕" },
    { name: "Employee Search", icon: "🔍" },
    { name: "Multiple Tabs", icon: "📑" },
    { name: "Menu", icon: "📋" },
    { name: "Autocomplete", icon: "⌨️" },
    { name: "Collapsible Content", icon: "📂" },
    { name: "Images", icon: "🖼️" },
    { name: "Slider", icon: "🎚️" },
    { name: "Tooltips", icon: "💬" },
    { name: "Popups", icon: "🪟" },
    { name: "Links", icon: "🔗" },
    { name: "CSS Properties", icon: "🎨" },
    { name: "iFrames", icon: "🌐" },
    { name: "Settings", icon: "⚙️" }
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>MAGNUS</h2>
        <p>Admin Portal</p>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`sidebar-link ${
              activePage === item.name ? "active" : ""
            }`}
            onClick={() => onNavigate(item.name)}
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        Employee Management System
      </div>
    </aside>
  );
}

export default Sidebar;
