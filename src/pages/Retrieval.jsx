import React, { useState } from 'react';
import DropZone from '../components/DropZone';
import Spinner from '../components/Spinner';
import ViewerModal from '../components/ViewerModal';
import { verifyAccess } from '../utils/api';

/**
 * Retrieval
 * - Beneficiary verifies with name + fingerprint + master password
 * - Server returns authorized files (url or blob_b64)
 * - Preview PDFs/images in a modal (object URLs)
 */
export default function Retrieval() {
  const [documentId, setDocumentId] = useState('');
  const [beneficiaryName, setBeneficiaryName] = useState('');
  const [master, setMaster] = useState('');
  const [fp, setFp] = useState(null);
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState([]);

  // Preview modal
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerSrc, setViewerSrc] = useState('');
  const [viewerType, setViewerType] = useState('');
  const [viewerTitle, setViewerTitle] = useState('');

  async function unlock() {
    if (!documentId || !beneficiaryName || !master || !fp) {
      alert('Enter all fields and provide fingerprint image');
      return;
    }
    setLoading(true);
    try {
      // Expecting server to return: { files: [{name, size, content_type, url?|preview_url?|blob_b64?}] }
      const res = await verifyAccess({
        document_id: documentId,
        beneficiary_name: beneficiaryName,
        master_password: master,
        file: fp
      });
      setFiles(res.files || []);
    } catch (e) {
      alert(`Verification failed: ${e.message}`);
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }

  // Build an object URL from b64 data (fallback)
  function objectURLfromB64(b64, type = 'application/octet-stream') {
    const byteChars = atob(b64);
    const byteNumbers = new Array(byteChars.length);
    for (let i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
    const blob = new Blob([new Uint8Array(byteNumbers)], { type });
    return URL.createObjectURL(blob);
  }

  function isPreviewable(ct) {
    return ct?.startsWith('image/') || ct === 'application/pdf';
  }

  function preview(file) {
    // Try preview_url first (ideal)
    if (file.preview_url && isPreviewable(file.content_type)) {
      setViewerType(file.content_type);
      setViewerTitle(file.name);
      setViewerSrc(file.preview_url);
      setViewerOpen(true);
      return;
    }
    // Try normal URL (server might serve inline for images/pdfs)
    if (file.url && isPreviewable(file.content_type)) {
      setViewerType(file.content_type);
      setViewerTitle(file.name);
      setViewerSrc(file.url);
      setViewerOpen(true);
      return;
    }
    // Try embedded data
    if (file.blob_b64 && isPreviewable(file.content_type)) {
      const url = objectURLfromB64(file.blob_b64, file.content_type || 'application/octet-stream');
      setViewerType(file.content_type);
      setViewerTitle(file.name);
      setViewerSrc(url);
      setViewerOpen(true);
      return;
    }
    // Fallback: open in new tab if URL exists
    if (file.url) {
      window.open(file.url, '_blank', 'noopener');
      return;
    }
    alert('No preview available for this file');
  }

  function download(file) {
    // If server provided presigned URL, use it
    if (file.url) {
      const a = document.createElement('a');
      a.href = file.url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
    // Or from embedded data
    if (file.blob_b64) {
      const url = objectURLfromB64(file.blob_b64, file.content_type || 'application/octet-stream');
      const a = document.createElement('a');
      a.href = url;
      a.download = file.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      return;
    }
    alert('No download data available');
  }

  return (
    <>
      <div className="grid">
        <div className="card">
          <div className="card-title">Unlock Access</div>

          <div className="form-group">
            <label className="form-label">Document ID</label>
            <input className="form-input" value={documentId} onChange={(e) => setDocumentId(e.target.value)} placeholder="UUID" />
          </div>

          <div className="form-group">
            <label className="form-label">Beneficiary Name</label>
            <input className="form-input" value={beneficiaryName} onChange={(e) => setBeneficiaryName(e.target.value)} placeholder="John Doe" />
          </div>

          <div className="form-group">
            <label className="form-label">Master Password</label>
            <input type="password" className="form-input" value={master} onChange={(e) => setMaster(e.target.value)} />
          </div>

          <DropZone onFiles={(files) => setFp(files[0])} accept="image/*" label="Drag & drop fingerprint image or" button="Select image" />

          <div className="action-row" style={{ marginTop: 12 }}>
            <button className="btn btn-primary" onClick={unlock} disabled={loading}>
              {loading ? <Spinner label="Verifying..." /> : 'Verify & Load Files'}
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Incoming Files</div>
          {!files.length ? (
            <div className="empty-state"><Spinner /> Authenticate to view files</div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {files.map((f, i) => (
                <div className="file-item" key={i}>
                  <div className="file-icon">📁</div>
                  <div className="file-info">
                    <div className="file-name">{f.name}</div>
                    <div className="file-meta">
                      {(f.size && (f.size/1024/1024).toFixed(2)+' MB') || ''} • {f.content_type || 'file'}
                    </div>
                  </div>
                  <div className="file-actions">
                    <button className="btn" onClick={() => preview(f)}>Preview</button>
                    <button className="btn btn-primary" onClick={() => download(f)}>Download</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal viewer for preview */}
      <ViewerModal
        open={viewerOpen}
        onClose={() => {
          // revoke temp object URLs if any
          if (viewerSrc?.startsWith('blob:')) {
            URL.revokeObjectURL(viewerSrc);
          }
          setViewerOpen(false);
          setViewerSrc('');
          setViewerType('');
          setViewerTitle('');
        }}
        src={viewerSrc}
        contentType={viewerType}
        title={viewerTitle}
      />
    </>
  );
}