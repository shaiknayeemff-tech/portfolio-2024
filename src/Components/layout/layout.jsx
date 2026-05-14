import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './NA.jpg'; 
import './layout.css'; 
import '@fortawesome/fontawesome-free/css/all.min.css';

const Layout = ({ children }) => {
  const [menuVisible, setMenuVisible] = useState(false);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  return (
    <div>
      <div className="q1">
        <nav className="navbar">
          <div className="logo">
            <Link to="/">
              <img src={Logo} alt="Logo" />
            </Link>
          </div>
          <ul className={`nav-links ${menuVisible ? 'active' : ''}`}>
            <li> <Link to="/about">About</Link> </li>
            <li> <Link to="/qualification">Qualification</Link> </li>
            <li> <Link to="/projects">Projects</Link> </li>
            <li> <Link to="/experience">Experience</Link> </li>
            <li> <Link to="/activities">Activities</Link> </li>
          </ul>
          <i className="fa-solid fa-bars" id="iconic" onClick={toggleMenu}></i>
        </nav>
      </div>

      <div>{children}</div>
    </div>
  );
}

export default Layout;
