import React, { useState } from 'react';
import DropZone from '../components/DropZone';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { uploadDocument } from '../utils/api';

export default function Upload() {
  const { token } = useAuth();
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [master, setMaster] = useState('');
  const [requiresBio, setRequiresBio] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    if (!token) { alert('Login required'); return; }
    if (!file || !master || !title) { alert('Title, master password and file are required'); return; }
    try {
      setLoading(true);
      await uploadDocument({
        token,
        title,
        description,
        master_password: master,
        requires_biometric: requiresBio,
        recipients: '[]',
        file
      });
      alert('Uploaded');
      setFile(null); setTitle(''); setDescription(''); setMaster(''); setRequiresBio(false);
    } catch (e) {
      alert(`Upload failed: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-title">Upload Document</div>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label">Description</label>
        <input className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label">Master Password</label>
        <input type="password" className="form-input" value={master} onChange={(e) => setMaster(e.target.value)} />
      </div>

      <div className="form-group">
        <label className="form-label">Require Biometric</label>
        <input type="checkbox" checked={requiresBio} onChange={(e) => setRequiresBio(e.target.checked)} /> Require beneficiary biometrics
      </div>

      <DropZone onFiles={(f) => setFile(f[0])} accept="*/*" label="Drag & drop a document or" button="Select file" />

      <div className="action-row" style={{ marginTop: 14 }}>
        <button className="btn btn-primary" onClick={onSubmit} disabled={loading}>
          {loading ? <Spinner label="Uploading..." /> : 'Upload'}
        </button>
      </div>
    </div>
  );
}