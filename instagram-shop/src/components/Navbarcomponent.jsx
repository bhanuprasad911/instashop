import React from 'react';
import Style from '../styles/navbar.module.css';

function Navbarcomponent({ username, imagepath, setProfiletab, profileTab }) {
  return (
    <nav className={Style.main}>
      <span className={Style.logo}>Instagram Shop</span>
      <div 
        className={Style.userdetails} 
        onClick={() => setProfiletab(!profileTab)}
        role="button"
      >
        <img className={Style.profileImage} src={imagepath} alt="profile" />
        <p className={Style.username}>{username}</p>
      </div>
    </nav>
  );
}

export default Navbarcomponent;