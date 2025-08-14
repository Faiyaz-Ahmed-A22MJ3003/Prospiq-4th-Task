
import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <span>Celestial</span>
      </div>
      <div className="user-info">
        <p className="username">Kenneth Osborne</p>
        <p className="welcome">Welcome</p>
      </div>
      <input className="search-box" placeholder="Type to search..." />
      <nav className="nav-menu">
        <ul>
          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Dashboard
            </NavLink>
            <span className="badge">New</span>
          </li>
          <li>
            <NavLink
              to="/ui-elements"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              UI Elements
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/form-elements"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Form elements
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/charts"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Charts
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/tables"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Tables
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/icons"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Icons
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/user-pages"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              User Pages
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/error-pages"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Error pages
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/docs"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Documentation
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;
