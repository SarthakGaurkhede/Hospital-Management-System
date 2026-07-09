import React, { useState } from 'react';
import { IconClose } from './icons';

/**
 * Generic confirmation dialog. If `requireTyped` is set, the user must
 * type that exact string before the confirm button becomes active —
 * used for irreversible bulk-delete operations.
 */
export default function ConfirmDialog({
  title,
  description,
  confirmLabel = 'Confirm',
  danger = true,
  requireTyped,
  onConfirm,
  onCancel,
}) {
  const [typed, setTyped] = useState('');
  const locked = requireTyped && typed !== requireTyped;

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal modal-small" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onCancel} aria-label="Close">
            <IconClose className="btn-icon" />
          </button>
        </div>
        <div className="confirm-body">
          <p>{description}</p>
          {requireTyped && (
            <input
              className="input confirm-type-input"
              placeholder={`Type "${requireTyped}" to confirm`}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoFocus
            />
          )}
        </div>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`btn ${danger ? 'btn-danger-solid' : 'btn-primary'}`}
            disabled={locked}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
