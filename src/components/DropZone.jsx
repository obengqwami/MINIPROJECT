import React, { useRef } from 'react';

export default function DropZone({ onFiles, accept, multiple = false, label = 'Drag & drop here or', button = 'Browse' }) {
  const inputRef = useRef(null);
  const onDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files || []);
    onFiles(multiple ? files : files.slice(0, 1));
  };
  return (
    <div
      className="drop-zone"
      onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('dragover'); }}
      onDragLeave={(e) => e.currentTarget.classList.remove('dragover')}
      onDrop={onDrop}
    >
      <div className="drop-zone-icon">📄</div>
      <div className="drop-zone-text">{label}</div>
      <div className="drop-zone-subtext">{accept || 'Any file'}</div>
      <button className="browse-btn" onClick={() => inputRef.current.click()}>{button}</button>
      <input ref={inputRef} type="file" className="file-input" accept={accept} multiple={multiple}
        onChange={(e) => onFiles(Array.from(e.target.files || []))} />
    </div>
  );
}