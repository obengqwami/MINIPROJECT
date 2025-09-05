import React, { useEffect, useRef, useState } from 'react';
import '../styles/profile.css';
import { useAuth } from '../context/AuthContext'; // optional: update context user heading

// Small toast helper (local state UI)
function useToast() {
  const [toast, setToast] = useState(null);
  function show(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  }
  const node = toast ? (
    <div className={`notification notification-${toast.type} ${toast ? '' : 'fade-out'}`}>
      {toast.msg}
    </div>
  ) : null;
  return [node, show];
}

// Options
const COUNTRY_CODES = [
  { v: '+233', label: 'Ghana (+233)' },
  { v: '+234', label: 'Nigeria (+234)' },
  { v: '+254', label: 'Kenya (+254)' },
  { v: '+27',  label: 'South Africa (+27)' },
  { v: '+251', label: 'Ethiopia (+251)' },
  { v: '+20',  label: 'Egypt (+20)' },
  { v: '+212', label: 'Morocco (+212)' },
  { v: '+225', label: 'Ivory Coast (+225)' },
  { v: '+216', label: 'Tunisia (+216)' },
  { v: '+260', label: 'Zambia (+260)' },
];

const TIMEZONES = [
  'Africa/Accra', 'Africa/Lagos', 'Africa/Nairobi', 'Africa/Johannesburg',
  'Africa/Cairo', 'Africa/Addis_Ababa', 'Africa/Casablanca', 'Africa/Abidjan',
  'Africa/Tunis', 'Africa/Lusaka'
];

export default function Profile() {
  // Optional: if you want to reflect name/email in global header (not required)
  const { user, setUser } = useAuth?.() || { user: null, setUser: null };

  // Profile state
  const [fullName, setFullName] = useState('Kwame Johnson');
  const [email, setEmail] = useState('kwame@infoguard.com');
  const [jobTitle, setJobTitle] = useState('Security Administrator');
  const [countryCode, setCountryCode] = useState('+233');
  const [phone, setPhone] = useState('123456789');
  const [timezone, setTimezone] = useState('Africa/Accra');

  // Toggles
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [systemUpdates, setSystemUpdates] = useState(false);

  // Avatar
  const [avatarUrl, setAvatarUrl] = useState('');
  const fileInputRef = useRef(null);

  // Toast
  const [toastNode, showToast] = useToast();

  // Load from localStorage on mount
  useEffect(() => {
    // Theme handled globally (ThemeContext + Header). No theme toggle here.

    // Avatar
    const savedAvatar = localStorage.getItem('avatar');
    if (savedAvatar) setAvatarUrl(savedAvatar);

    // Profile
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        const p = JSON.parse(savedProfile);
        if (p.fullName) setFullName(p.fullName);
        if (p.email) setEmail(p.email);
        if (p.jobTitle) setJobTitle(p.jobTitle);
        if (p.phone) {
          // parse country code and last 9 digits as before
          const digits = (p.phone || '').replace(/\D/g, '');
          setPhone(digits.slice(-9));
          const matchCode = (p.phone || '').startsWith('+') ? (p.phone.match(/^\+\d+/)?.[0] || '+233') : '+233';
          setCountryCode(matchCode);
        }
        if (p.timezone) setTimezone(p.timezone);
      } catch {}
    }

    // Toggles
    const tf = localStorage.getItem('twoFactorEnabled');
    if (tf !== null) setTwoFactor(tf === 'true');
    const en = localStorage.getItem('emailNotifications');
    if (en !== null) setEmailNotif(en === 'true');
    const sa = localStorage.getItem('securityAlerts');
    if (sa !== null) setSecurityAlerts(sa === 'true');
    const su = localStorage.getItem('systemUpdates');
    if (su !== null) setSystemUpdates(su === 'true');
  }, []);

  // Handlers
  function onAvatarEditClick() {
    fileInputRef.current?.click();
  }

  function onAvatarChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const url = String(evt.target.result);
      setAvatarUrl(url);
      localStorage.setItem('avatar', url);
    };
    reader.readAsDataURL(file);
  }

  function onSaveProfile() {
    const userProfile = {
      fullName,
      email,
      jobTitle,
      phone: `${countryCode}${phone}`,
      timezone
    };
    localStorage.setItem('userProfile', JSON.stringify(userProfile));

    // Optional: reflect in global auth context
    if (setUser) {
      setUser({ ...(user || {}), username: fullName, email });
    }

    showToast('Profile saved successfully!', 'success');
  }

  function onChangePassword() {
    showToast('Password change feature coming soon!', 'info');
  }

  function onViewActivity() {
    showToast('Login activity feature coming soon!', 'info');
  }

  // Persist toggles
  useEffect(() => {
    localStorage.setItem('twoFactorEnabled', String(twoFactor));
  }, [twoFactor]);

  useEffect(() => {
    localStorage.setItem('emailNotifications', String(emailNotif));
  }, [emailNotif]);

  useEffect(() => {
    localStorage.setItem('securityAlerts', String(securityAlerts));
  }, [securityAlerts]);

  useEffect(() => {
    localStorage.setItem('systemUpdates', String(systemUpdates));
  }, [systemUpdates]);

  // Derived avatar initial if no image
  const nameInitial = (fullName || 'K').charAt(0).toUpperCase();

  return (
    <>
      <div className="profile-container">
        {/* Profile header card */}
        <div className="card profile-card">
          <div className="profile-header">
            <div className="avatar-container">
              <div
                className="avatar"
                style={avatarUrl ? {
                  backgroundImage: `url(${avatarUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: 'transparent'
                } : {}}
              >
                {!avatarUrl && nameInitial}
              </div>
              <button className="avatar-edit-btn" onClick={onAvatarEditClick} title="Edit avatar">✏️</button>
              <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={onAvatarChange} />
            </div>

            <div className="profile-info">
              <h2 className="profile-name" id="profileNameHeading">{fullName}</h2>
              <p className="profile-email" id="profileEmailText">{email}</p>
              <p className="profile-role">Administrator</p>
            </div>
          </div>
        </div>

        {/* Account settings */}
        <div className="card">
          <div className="card-title"><i>🔑</i> Account Settings</div>
          <div className="settings-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Job Title</label>
              <input className="form-input" value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div className="phone-input-group">
                <select className="form-select country-code" value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
                  {COUNTRY_CODES.map(c => <option key={c.v} value={c.v}>{c.label}</option>)}
                </select>
                <input type="tel" className="form-input phone-number" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Timezone</label>
              <select className="form-select" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                {TIMEZONES.map(tz => <option key={tz} value={tz}>{tz}</option>)}
              </select>
            </div>

            <button className="btn btn-success" onClick={onSaveProfile}><i>💾</i> Save Changes</button>
          </div>
        </div>

        {/* Security settings */}
        <div className="card">
          <div className="card-title"><i>🔒</i> Security Settings</div>
          <div className="security-settings">
            <div className="security-item">
              <div>
                <h3>Password</h3>
                <p>Last changed 3 months ago</p>
              </div>
              <button className="btn btn-primary" onClick={onChangePassword}>Change Password</button>
            </div>

            <div className="security-item">
              <div>
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={twoFactor} onChange={(e) => setTwoFactor(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div className="security-item">
              <div>
                <h3>Login Activity</h3>
                <p>View recent sign-ins</p>
              </div>
              <button className="btn btn-primary" onClick={onViewActivityBtn}>View Activity</button>
            </div>
          </div>
        </div>

        {/* Notification settings */}
        <div className="card">
          <div className="card-title"><i>🔔</i> Notification Preferences</div>
          <div className="notification-settings">
            <div className="notification-item">
              <div>
                <h3>Email Notifications</h3>
                <p>Receive important updates via email</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div>
                <h3>Security Alerts</h3>
                <p>Immediate notifications for security events</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={securityAlerts} onChange={(e) => setSecurityAlerts(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>

            <div className="notification-item">
              <div>
                <h3>System Updates</h3>
                <p>Notifications about system maintenance</p>
              </div>
              <label className="toggle-switch">
                <input type="checkbox" checked={systemUpdates} onChange={(e) => setSystemUpdates(e.target.checked)} />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Toast node */}
      {toastNode}
    </>
  );

  function onViewActivityBtn() {
    onViewActivity();
  }
}