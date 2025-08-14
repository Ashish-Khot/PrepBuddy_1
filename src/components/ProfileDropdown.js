import React, { useRef, useEffect } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import UserProfile from "./UserProfile";
import gsap from "gsap";
import "./ProfileDropdown.css";

function ProfileDropdown({ user, onLogout, show }) {
  const dropdownRef = useRef();

  useEffect(() => {
    if (show && dropdownRef.current) {
      gsap.fromTo(
        dropdownRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    }
    if (!show && dropdownRef.current) {
      gsap.to(dropdownRef.current, { opacity: 0, y: -20, duration: 0.25, ease: "power2.in" });
    }
  }, [show]);

  return (
    <div
      ref={dropdownRef}
      className="profile-dropdown-white"
      style={{ display: show ? 'block' : 'none' }}
    >
      <UserProfile user={user} />
      <button
        className="profile-dropdown-logout"
        onClick={onLogout}
      >
        <FontAwesomeIcon icon={faSignOutAlt} /> Logout
      </button>
    </div>
  );
}

export default ProfileDropdown;
