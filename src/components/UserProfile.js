import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faGraduationCap, faMapMarkerAlt, faShareAlt, faEdit } from '@fortawesome/free-solid-svg-icons';
import "./UserProfile.css";

function UserProfile({ user }) {
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(user.name || '');
  const [education, setEducation] = useState(user.education || '');
  const [location, setLocation] = useState(user.location || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await fetch(`/api/users/profile/${user.id || user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, education, location })
      });
      setEdit(false);
    } catch (err) {
      alert('Failed to save profile');
    }
    setSaving(false);
  };

  return (
    <div className="user-profile-card">
      <div className="user-profile-header">
        <div className="user-profile-avatar">
          {user.profilePic ? (
            <img src={user.profilePic} alt="Profile" />
          ) : (
            <span>{user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'U'}</span>
          )}
        </div>
        <div className="user-profile-main">
          {edit ? (
            <input className="user-profile-edit-input" value={name} onChange={e => setName(e.target.value)} />
          ) : (
            <div className="user-profile-name">{name}</div>
          )}
          <div className="user-profile-username">_{name?.split(' ')[0] || 'User'}_{user._id?.slice(-2) || '00'}</div>
        </div>
        <button className="user-profile-edit" title="Edit Profile" onClick={() => setEdit(e => !e)}>
          <FontAwesomeIcon icon={faEdit} />
        </button>
      </div>
      <hr className="user-profile-divider" />
      <div className="user-profile-section-title">Personal Information</div>
      <div className="user-profile-info-list">
        <div className="user-profile-info-item">
          <FontAwesomeIcon icon={faEnvelope} />
          <span>{user.email}</span>
        </div>
        <div className="user-profile-info-item">
          <FontAwesomeIcon icon={faGraduationCap} />
          {edit ? (
            <input className="user-profile-edit-input" value={education} onChange={e => setEducation(e.target.value)} />
          ) : (
            <span>{education || '-'}</span>
          )}
        </div>
        <div className="user-profile-info-item">
          <FontAwesomeIcon icon={faMapMarkerAlt} />
          {edit ? (
            <input className="user-profile-edit-input" value={location} onChange={e => setLocation(e.target.value)} />
          ) : (
            <span>{location || '-'}</span>
          )}
        </div>
      </div>
      <hr className="user-profile-divider" />
      <button className="user-profile-share">
        <FontAwesomeIcon icon={faShareAlt} /> Share your Profile
      </button>
      {edit && (
        <button className="user-profile-save" onClick={handleSave} disabled={saving} style={{marginTop:10}}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      )}
    </div>
  );
}

export default UserProfile;
