import React from "react";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="sidebar-title">Play</div>
        <button className="sidebar-item sidebar-item-active">
          Play vs Computer
        </button>
        <button className="sidebar-item">Play Online</button>
        <button className="sidebar-item">Play vs Friend</button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Improve</div>
        <button className="sidebar-item">Puzzles</button>
        <button className="sidebar-item">Lessons</button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-title">Account</div>
        <button className="sidebar-item">Profile</button>
        <button className="sidebar-item">Settings</button>
      </div>
    </aside>
  );
};

export default Sidebar;
