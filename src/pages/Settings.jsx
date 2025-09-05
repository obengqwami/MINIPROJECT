import React from 'react';

export default function Settings() {
  return (
    <div className="card">
      <div className="card-title"><i>⚙️</i> Settings</div>
      <p style={{ color: 'var(--card-subtitle)' }}>
        Configure your preferences here. This is a placeholder settings page.
      </p>

      <div className="form-group" style={{ marginTop: 12 }}>
        <label className="form-label">Language</label>
        <select className="form-select" defaultValue="en">
          <option value="en">English</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
          <option value="pt">Portuguese</option>
          <option value="ar">Arabic</option>
          <option value="sw">Swahili</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Timezone</label>
        <select className="form-select" defaultValue="Africa/Accra">
          <option value="Africa/Accra">Accra (GMT+0)</option>
          <option value="Africa/Lagos">Lagos (GMT+1)</option>
          <option value="Africa/Nairobi">Nairobi (GMT+3)</option>
          <option value="Africa/Johannesburg">Johannesburg (GMT+2)</option>
          <option value="Africa/Cairo">Cairo (GMT+2)</option>
          <option value="Africa/Addis_Ababa">Addis Ababa (GMT+3)</option>
          <option value="Africa/Casablanca">Casablanca (GMT+1)</option>
          <option value="Africa/Abidjan">Abidjan (GMT+0)</option>
          <option value="Africa/Tunis">Tunis (GMT+1)</option>
          <option value="Africa/Lusaka">Lusaka (GMT+2)</option>
        </select>
      </div>

      <button className="btn btn-primary">Save Settings</button>
    </div>
  );
}