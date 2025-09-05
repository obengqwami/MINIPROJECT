import React from 'react';

/**
 * ViewerModal
 * - Displays PDFs via <iframe> and images via <img>
 * - Accepts a blob/object URL or remote URL
 */
export default function ViewerModal({ open, onClose, src, contentType, title }) {
  if (!open) return null;

  const isImage = contentType?.startsWith('image/');
  const isPdf = contentType === 'application/pdf';

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000
    }}>
      <div style={{ width: '90%', height: '90%', background: '#fff', borderRadius: 12, display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 10, borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ color: '#333' }}>{title || 'Preview'}</strong>
          <button className="btn btn-danger" onClick={onClose}>Close</button>
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {isImage && <img src={src} alt={title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />}
          {isPdf && <iframe src={src} title={title} style={{ width: '100%', height: '100%', border: 'none' }} />}
          {!isImage && !isPdf && (
            <div style={{ padding: 20, color: '#444' }}>
              Preview not supported for this file type. Try downloading instead.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}