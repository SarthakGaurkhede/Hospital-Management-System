import React, { useState } from 'react';
import { emptyDoctor } from '../api/hospitalApi';
import { IconClose, IconPlus, IconTrash, IconStethoscope } from './icons';

export default function HospitalFormModal({ initial, onSave, onCancel, saving }) {
  const isEdit = Boolean(initial?.id);
  const [form, setForm] = useState(() => ({
    ...initial,
    address: initial.address || { dono: '', street: '', state: '' },
    doctors: initial.doctors || [],
  }));
  const [error, setError] = useState('');

  const setField = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const setAddressField = (field, value) =>
    setForm((f) => ({ ...f, address: { ...f.address, [field]: value } }));

  const addDoctor = () => setForm((f) => ({ ...f, doctors: [...f.doctors, emptyDoctor()] }));
  const removeDoctor = (idx) =>
    setForm((f) => ({ ...f, doctors: f.doctors.filter((_, i) => i !== idx) }));
  const setDoctorField = (idx, field, value) =>
    setForm((f) => ({
      ...f,
      doctors: f.doctors.map((d, i) => (i === idx ? { ...d, [field]: value } : d)),
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name?.trim()) {
      setError('Hospital name is required.');
      return;
    }
    if (!form.location?.trim()) {
      setError('Location is required.');
      return;
    }
    setError('');

    const payload = {
      ...form,
      rating: Number(form.rating) || 0,
      mobile: form.mobile === '' ? null : Number(form.mobile),
      address:
        form.address.dono || form.address.street || form.address.state ? form.address : null,
      doctors: form.doctors.filter((d) => d.name?.trim()),
    };
    onSave(payload);
  };

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h3>{isEdit ? `Edit ${initial.name || 'hospital'}` : 'Add a hospital'}</h3>
          <button className="modal-close" onClick={onCancel} aria-label="Close">
            <IconClose className="btn-icon" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}

          <div className="form-grid">
            <div className="field full">
              <label htmlFor="name">Hospital name</label>
              <input
                id="name"
                className="input"
                value={form.name || ''}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="e.g. St. Anne General Hospital"
              />
            </div>

            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                className="input"
                value={form.location || ''}
                onChange={(e) => setField('location', e.target.value)}
                placeholder="City / area"
              />
            </div>

            <div className="field">
              <label htmlFor="rating">Rating (0–5)</label>
              <input
                id="rating"
                type="number"
                min="0"
                max="5"
                className="input"
                value={form.rating ?? 0}
                onChange={(e) => setField('rating', e.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                className="input"
                value={form.email || ''}
                onChange={(e) => setField('email', e.target.value)}
                placeholder="contact@hospital.org"
              />
            </div>

            <div className="field">
              <label htmlFor="mobile">Mobile</label>
              <input
                id="mobile"
                className="input"
                value={form.mobile ?? ''}
                onChange={(e) => setField('mobile', e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="9876543210"
              />
            </div>
          </div>

          <div className="section-label">Address</div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="dono">Door no.</label>
              <input
                id="dono"
                className="input"
                value={form.address.dono || ''}
                onChange={(e) => setAddressField('dono', e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="street">Street</label>
              <input
                id="street"
                className="input"
                value={form.address.street || ''}
                onChange={(e) => setAddressField('street', e.target.value)}
              />
            </div>
            <div className="field full">
              <label htmlFor="state">State</label>
              <input
                id="state"
                className="input"
                value={form.address.state || ''}
                onChange={(e) => setAddressField('state', e.target.value)}
              />
            </div>
          </div>

          <div className="section-label">
            <IconStethoscope className="btn-icon" style={{ marginRight: 4 }} /> Doctors
          </div>

          {form.doctors.length === 0 && (
            <p className="hint-text" style={{ marginBottom: 'var(--space-3)' }}>
              No doctors added yet.
            </p>
          )}

          {form.doctors.map((doc, idx) => (
            <div className="doctor-row" key={idx}>
              <input
                className="input"
                placeholder="Name"
                value={doc.name || ''}
                onChange={(e) => setDoctorField(idx, 'name', e.target.value)}
              />
              <input
                className="input"
                placeholder="Specialization"
                value={doc.specialization || ''}
                onChange={(e) => setDoctorField(idx, 'specialization', e.target.value)}
              />
              <input
                className="input"
                placeholder="Location"
                value={doc.location || ''}
                onChange={(e) => setDoctorField(idx, 'location', e.target.value)}
              />
              <button
                type="button"
                className="remove-row-btn"
                onClick={() => removeDoctor(idx)}
                aria-label="Remove doctor"
              >
                <IconTrash style={{ width: 14, height: 14 }} />
              </button>
            </div>
          ))}

          <button type="button" className="btn btn-ghost btn-sm" onClick={addDoctor}>
            <IconPlus className="btn-icon" /> Add doctor
          </button>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Add hospital'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
