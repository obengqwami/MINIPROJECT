import React, { useState, useEffect } from 'react';
import DropZone from '../components/DropZone';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { listDocuments, enrollBeneficiary } from '../utils/api';

export default function BeneficiaryEnroll() {
  const { token } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [documentId, setDocumentId] = useState('');
  const [name, setName] = useState('');
  const [fp, setFp] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    listDocuments(token).then(setDocuments).catch(console.error);
  }, [token]);

  const submit = async () => {
    if (!token) { alert('Login required'); return; }
    if (!documentId || !name || !fp) { alert('Select document, enter name, and provide fingerprint image'); return; }
    setLoading(true);
    try {
      await enrollBeneficiary({ token, document_id: documentId, beneficiary_name: name, device_info: '{"device":"web"}', file: fp });
      alert('Beneficiary enrolled');
      setName(''); setFp(null);
    } catch (e) {
      alert(`Enroll failed: ${e.message}`);
    } finally { setLoading(false); }
  };

  return (
    <div className="card">
      <div className="card-title">Enroll Beneficiary (Name + Fingerprint)</div>

      <div className="form-group">
        <label className="form-label">Document</label>
        <select className="form-select" value={documentId} onChange={(e) => setDocumentId(e.target.value)}>
          <option value="">Select document</option>
          {documents.map(d => <option key={d.id} value={d.id}>{d.title || d.original_filename}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Beneficiary Name</label>
        <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="John Doe" />
      </div>

      <DropZone onFiles={(files) => setFp(files[0])} accept="image/png,image/jpeg,image/jpg,image/bmp,image/tiff,image/wsq" label="Drag & drop fingerprint image or" button="Select image" />

      <div className="action-row" style={{ marginTop: 14 }}>
        <button className="btn btn-primary" onClick={submit} disabled={loading}>
          {loading ? <Spinner label="Enrolling..." /> : 'Enroll'}
        </button>
      </div>
    </div>
  );
}