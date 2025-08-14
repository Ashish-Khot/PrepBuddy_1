
import React, { useRef, useState, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faSignOutAlt, faCamera } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from "../context/AuthContext";
import "./Header.css";

import ProfileDropdown from "./ProfileDropdown";


function Header({ user }) {
  const { logout } = useAuth();
  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'U';
  const [profilePic, setProfilePic] = useState(user?.profilePic || null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const avatarRef = useRef();
  const fileInputRef = useRef();

  useEffect(() => {
    setProfilePic(user?.profilePic || null);
  }, [user]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e) {
      if (dropdownOpen && avatarRef.current && !avatarRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dropdownOpen]);

  const handlePicChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = async (ev) => {
        setProfilePic(ev.target.result);
        // Save to backend
        try {
          await fetch(`/api/users/profile/${user.id}/picture`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ profilePic: ev.target.result })
          });
        } catch (err) {}
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <span role="img" aria-label="book">📖</span>
        <span className="logo-text">PrepBuddy</span>
      </div>
      <input className="search" placeholder="Search courses, lessons, or topics..." />
      <div className="header-actions">
        <span className="bell">
          <FontAwesomeIcon icon={faBell} />
        </span>
        <div className="profile" ref={avatarRef} style={{ position: 'relative' }}>
          <div
            className="avatar"
            style={{ position: 'relative', cursor: 'pointer', background: '#2563eb', color: '#fff' }}
            onClick={() => setDropdownOpen((v) => !v)}
          >
            {profilePic ? (
              <img src={profilePic} alt="Profile" style={{ width: 40, height: 40, borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              initials
            )}
            <span
              style={{ position: 'absolute', bottom: 0, right: 0, background: '#fff', borderRadius: '50%', padding: 2 }}
              onClick={e => { e.stopPropagation(); fileInputRef.current.click(); }}
            >
              <FontAwesomeIcon icon={faCamera} size="xs" color="#2563eb" />
            </span>
            <input
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              ref={fileInputRef}
              onChange={handlePicChange}
            />
          </div>
          <ProfileDropdown user={{ ...user, profilePic: profilePic }} onLogout={logout} show={dropdownOpen} />
        </div>
      </div>
    </header>
  );
}

export default Header;
