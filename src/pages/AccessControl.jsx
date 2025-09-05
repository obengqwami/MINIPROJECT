import React, { useMemo, useState } from 'react';
import '../styles/access.css';

// Tiny toast helper
function useToast() {
  const [toast, setToast] = useState(null);
  function show(text, type = 'success') {
    setToast({ text, type });
    setTimeout(() => setToast(null), 2500);
  }
  const node = toast ? (
    <div className={`notification ${toast.type} show`}>{toast.text}</div>
  ) : null;
  return [node, show];
}

// Initial demo data (same as your previous page)
const INITIAL_USERS = [
  { id: 1, name: 'Kwame Johnson', email: 'kwame@infoguard.com', role: 'admin' },
  { id: 2, name: 'Sarah Williams', email: 'sarah@infoguard.com', role: 'edit' },
  { id: 3, name: 'Michael Chen', email: 'michael@infoguard.com', role: 'view' },
  { id: 4, name: 'Aisha Mohammed', email: 'aisha@infoguard.com', role: 'admin' },
  { id: 5, name: 'David Rodriguez', email: 'david@infoguard.com', role: 'edit' }
];

const INITIAL_ACTIVITIES = [
  { id: 1, action: 'Kwame Johnson updated user permissions', info: 'Sarah Williams - Changed from View Only to Edit Access', icon: '🔒', time: '10:24 AM' },
  { id: 2, action: 'New user added', info: 'David Rodriguez - Edit Access', icon: '👤', time: 'Yesterday' },
  { id: 3, action: 'Access audit completed', info: 'System-wide security review', icon: '🔍', time: '2 days ago' },
  { id: 4, action: 'Failed login attempt', info: 'Blocked IP: 192.168.23.45', icon: '⚠️', time: '3 days ago' }
];

export default function AccessControl() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [accessLevel, setAccessLevel] = useState('view');
  const [perms, setPerms] = useState({
    viewDocs: false,
    downloadFiles: false,
    editMetadata: false,
    manageUsers: false
  });

  const [toastNode, showToast] = useToast();

  // Stats
  const activeUsersCount = users.length;
  const adminUsersCount = useMemo(() => users.filter(u => u.role === 'admin').length, [users]);
  const compliancePercent = 86; // keep same as your original

  function resetForm() {
    setUserName('');
    setUserEmail('');
    setAccessLevel('view');
    setPerms({ viewDocs: false, downloadFiles: false, editMetadata: false, manageUsers: false });
  }

  function addUser() {
    if (!userName.trim() || !userEmail.trim()) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    if (users.some(u => u.email.toLowerCase() === userEmail.toLowerCase())) {
      showToast('User with that email already exists', 'error');
      return;
    }

    const newUser = {
      id: Date.now(),
      name: userName.trim(),
      email: userEmail.trim(),
      role: accessLevel
      // perms could be stored or sent to backend if needed
    };

    setUsers(prev => [newUser, ...prev]);
    setActivities(prev => [
      {
        id: Date.now(),
        action: 'New user added',
        info: `${newUser.name} - ${accessLevel === 'view' ? 'View Only' : accessLevel === 'edit' ? 'Edit Access' : 'Admin'}`,
        icon: '👤',
        time: 'Just now'
      },
      ...prev
    ]);

    resetForm();
    showToast(`User ${newUser.name} added successfully!`, 'success');
  }

  function removeUser(id) {
    const user = users.find(u => u.id === id);
    if (!user) return;
    if (!confirm(`Are you sure you want to remove ${user.name}?`)) return;

    setUsers(prev => prev.filter(u => u.id !== id));
    setActivities(prev => [
      {
        id: Date.now(),
        action: 'User removed',
        info: `${user.name} (${user.email})`,
        icon: '❌',
        time: 'Just now'
      },
      ...prev
    ]);

    showToast(`User ${user.name} removed successfully!`, 'success');
  }

  function editUser(id) {
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return;
    const current = users[idx];
    const newName = prompt('Edit user name:', current.name);
    if (!newName || newName === current.name) return;

    const updated = { ...current, name: newName };
    const next = [...users];
    next[idx] = updated;
    setUsers(next);

    setActivities(prev => [
      {
        id: Date.now(),
        action: 'User updated',
        info: `${current.name} renamed to ${newName}`,
        icon: '✏️',
        time: 'Just now'
      },
      ...prev
    ]);

    showToast('User updated successfully!', 'success');
  }

  return (
    <>
      {/* Top stats */}
      <div className="access-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value" id="activeUsersCount">{activeUsersCount}</div>
          <div className="stat-label">Active Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-value" id="adminUsersCount">{adminUsersCount}</div>
          <div className="stat-label">Admin Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔑</div>
          <div className="stat-value">{compliancePercent}%</div>
          <div className="stat-label">Access Compliance</div>
        </div>
      </div>

      {/* Add user */}
      <div className="card">
        <div className="card-title"><i>👤</i> Add New User</div>
        <div className="add-user-form">
          <div className="form-group">
            <label className="form-label">User Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="Enter full name"
              value={userName}
              onChange={e => setUserName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">User Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter user email"
              value={userEmail}
              onChange={e => setUserEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Access Level</label>
            <select
              className="form-select"
              value={accessLevel}
              onChange={e => setAccessLevel(e.target.value)}
            >
              <option value="view">View Only</option>
              <option value="edit">Edit Access</option>
              <option value="admin">Full Access (Admin)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Permissions</label>
            <div className="permissions-grid">
              <label className="permission-item">
                <input
                  type="checkbox"
                  checked={perms.viewDocs}
                  onChange={e => setPerms(p => ({ ...p, viewDocs: e.target.checked }))}
                />
                <span>View Documents</span>
              </label>
              <label className="permission-item">
                <input
                  type="checkbox"
                  checked={perms.downloadFiles}
                  onChange={e => setPerms(p => ({ ...p, downloadFiles: e.target.checked }))}
                />
                <span>Download Files</span>
              </label>
              <label className="permission-item">
                <input
                  type="checkbox"
                  checked={perms.editMetadata}
                  onChange={e => setPerms(p => ({ ...p, editMetadata: e.target.checked }))}
                />
                <span>Edit Metadata</span>
              </label>
              <label className="permission-item">
                <input
                  type="checkbox"
                  checked={perms.manageUsers}
                  onChange={e => setPerms(p => ({ ...p, manageUsers: e.target.checked }))}
                />
                <span>Manage Users</span>
              </label>
            </div>
          </div>

          <button className="btn btn-success" onClick={addUser}><i>➕</i> Add User</button>
        </div>
      </div>

      {/* User list */}
      <div className="card">
        <div className="card-title"><i>👥</i> User Access List</div>
        <div className="user-list" id="userList">
          {!users.length ? (
            <div className="empty-state">No users yet</div>
          ) : (
            users.map(user => (
              <div className="user-item" key={user.id}>
                <div className="user-info">
                  <div className="user-name">👤 {user.name}</div>
                  <div className="user-email">{user.email}</div>
                  <span className={`user-role role-${user.role}`}>
                    {user.role === 'view' ? 'View Only' : user.role === 'edit' ? 'Edit Access' : 'Admin'}
                  </span>
                </div>
                <div className="user-actions">
                  <button className="btn btn-primary" onClick={() => editUser(user.id)}>✏️ Edit</button>
                  <button className="btn btn-danger" onClick={() => removeUser(user.id)}>🗑️ Remove</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Activity */}
      <div className="card">
        <div className="card-title"><i>📜</i> Recent Access Activity</div>
        <div className="access-history" id="accessHistory">
          {!activities.length ? (
            <div className="empty-state">No activity yet</div>
          ) : (
            activities.map(a => (
              <div className="history-item" key={a.id}>
                <div className="history-icon">{a.icon}</div>
                <div className="history-details">
                  <div className="history-action">{a.action}</div>
                  <div className="history-info">{a.info}</div>
                </div>
                <div className="history-time">{a.time}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Toast */}
      {toastNode}
    </>
  );
}