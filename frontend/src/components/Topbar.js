import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './Topbar.css';

function Topbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="topbar">
      <nav className="nav-links">
        <a href="#">Calendar</a>
        <a href="#" className="active">Statistic</a>
        <a href="#">Employee</a>
      </nav>
      <div className="right-items">
        <a href="#">Help</a>
        <span className="icon" role="img" aria-label="mail">📧</span>
        <span className="icon" role="img" aria-label="notifications">🔔</span>
        
        {user ? (
          <>
            <div className="user-avatar">{user.username}</div>
            <button 
              onClick={logout} 
              style={{ marginLeft: '10px', padding: '5px 10px', cursor: 'pointer' }}
            >
              Logout
            </button>
          </>
        ) : (
          <div className="user-avatar">Guest</div>
        )}
      </div>
    </header>
  );
}

export default Topbar;
