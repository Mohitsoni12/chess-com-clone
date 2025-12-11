import React from "react";
import Navbar from "./navigation/Navbar";
import Sidebar from "./navigation/Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="app-root">
      <Navbar />
      <div className="app-main">
        <Sidebar />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
