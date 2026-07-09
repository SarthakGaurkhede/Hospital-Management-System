import React from 'react';
import { ratingTier } from '../api/hospitalApi';
import RatingBadge from './RatingBadge';
import { IconPin, IconMail, IconPhone, IconEdit, IconTrash } from './icons';

export default function HospitalCard({ hospital, onEdit, onDelete }) {
  const tier = ratingTier(hospital.rating);
  const address = hospital.address;
  const addressLine = address ? [address.dono, address.street, address.state].filter(Boolean).join(', ') : null;

  return (
    <div className="hospital-card">
      <div className={`hospital-card-tier tier-${tier}`} />
      <div className="hospital-card-body">
        <div className="hospital-card-top">
          <span className="hospital-name">{hospital.name || 'Untitled hospital'}</span>
          <RatingBadge rating={hospital.rating} />
          <span className="hospital-id">#{hospital.id}</span>
        </div>

        <div className="hospital-meta-row">
          {hospital.location && (
            <span className="meta-item">
              <IconPin className="meta-icon" /> {hospital.location}
            </span>
          )}
          {hospital.email && (
            <span className="meta-item">
              <IconMail className="meta-icon" /> {hospital.email}
            </span>
          )}
          {hospital.mobile ? (
            <span className="meta-item">
              <IconPhone className="meta-icon" /> {hospital.mobile}
            </span>
          ) : null}
        </div>

        {addressLine && <div className="hospital-meta-row">{addressLine}</div>}

        {hospital.doctors?.length > 0 && (
          <div className="doctor-chip-row">
            {hospital.doctors.map((d, i) => (
              <span className="doctor-chip" key={d.id ?? i}>
                Dr. {d.name}
                {d.specialization ? ` · ${d.specialization}` : ''}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="hospital-card-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(hospital)}>
          <IconEdit className="btn-icon" /> Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(hospital)}>
          <IconTrash className="btn-icon" /> Delete
        </button>
      </div>
    </div>
  );
}
