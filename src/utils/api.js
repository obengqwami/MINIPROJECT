const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000';

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiJSON(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiForm(path, { method = 'POST', token, formData }) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { ...authHeaders(token) },
    body: formData,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Auth
// Expect FastAPI JWT style: { access_token, token_type, refresh_token? }
export const register = (data) =>
  apiJSON('/api/v1/auth/register', { method: 'POST', body: data });

export const login = (data) =>
  apiJSON('/api/v1/auth/login', { method: 'POST', body: data });

export const me = (token) =>
  apiJSON('/api/v1/auth/me', { token });

// NOTE: If your backend returns tokens in a different shape,
// adjust the extraction in Login/Register pages accordingly.

// Documents
export function uploadDocument({ token, title, description, master_password, requires_biometric, recipients, file }) {
  const fd = new FormData();
  fd.append('title', title);
  fd.append('description', description || '');
  fd.append('master_password', master_password);
  fd.append('requires_biometric', String(requires_biometric));
  fd.append('recipients', recipients || '[]');
  fd.append('file', file);
  return apiForm('/api/v1/documents/upload', { method: 'POST', token, formData: fd });
}

export const listDocuments = (token, { skip = 0, limit = 10 } = {}) =>
  apiJSON(`/api/v1/documents/?skip=${skip}&limit=${limit}`, { token });

export const getDocument = (token, id) =>
  apiJSON(`/api/v1/documents/${id}`, { token });

export const downloadDocument = (token, document_id, { master_password, biometric_token }) =>
  apiJSON(`/api/v1/documents/${document_id}/download`, {
    method: 'POST',
    token,
    body: { master_password, biometric_token },
  });

// Beneficiaries
export function enrollBeneficiary({ token, document_id, beneficiary_name, device_info, file }) {
  const fd = new FormData();
  fd.append('document_id', document_id);
  fd.append('beneficiary_name', beneficiary_name);
  if (device_info) fd.append('device_info', device_info);
  fd.append('file', file);
  return apiForm('/api/v1/beneficiaries/enroll', { method: 'POST', token, formData: fd });
}

export function verifyAccess({ document_id, beneficiary_name, master_password, file }) {
  const fd = new FormData();
  fd.append('document_id', document_id);
  fd.append('beneficiary_name', beneficiary_name);
  fd.append('master_password', master_password);
  if (file) fd.append('file', file);
  return apiForm('/api/v1/beneficiaries/verify-access', { method: 'POST', formData: fd });
}

export const listBeneficiaries = (token, document_id) =>
  apiJSON(`/api/v1/beneficiaries/${document_id}`, { token });

export const revokeBeneficiary = (token, document_id, name) =>
  apiJSON(`/api/v1/beneficiaries/${document_id}/${encodeURIComponent(name)}`, { method: 'DELETE', token });