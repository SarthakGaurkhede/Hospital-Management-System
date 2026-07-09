import React, { useState } from 'react';
import { hospitalApi } from '../api/hospitalApi';
import { useToast } from '../context/ToastContext';
import ConfirmDialog from '../components/ConfirmDialog';
import { IconAlert } from '../components/icons';

export default function DataToolsPage() {
  const toast = useToast();
  const [confirmAction, setConfirmAction] = useState(null); // { title, description, run, requireTyped }
  const [busy, setBusy] = useState(false);

  // form state per tool
  const [byEmail, setByEmail] = useState('');
  const [rangeMin, setRangeMin] = useState('');
  const [rangeMax, setRangeMax] = useState('');
  const [gRating, setGRating] = useState('');
  const [gRatingLoc, setGRatingLoc] = useState({ rating: '', location: '' });
  const [bulkJson, setBulkJson] = useState(
    '[\n  {\n    "name": "Sunrise Care Hospital",\n    "location": "Bengaluru",\n    "rating": 4,\n    "email": "contact@sunrisecare.example",\n    "mobile": 9876543210\n  }\n]'
  );
  const [bulkError, setBulkError] = useState('');

  const runGuarded = async (fn, successMsg) => {
    setBusy(true);
    try {
      await fn();
      toast.success(successMsg);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
      setConfirmAction(null);
    }
  };

  const handleBulkImport = async (e) => {
    e.preventDefault();
    setBulkError('');
    let parsed;
    try {
      parsed = JSON.parse(bulkJson);
      if (!Array.isArray(parsed)) throw new Error('Expected a JSON array of hospitals.');
    } catch (err) {
      setBulkError(`Invalid JSON: ${err.message}`);
      return;
    }
    setBusy(true);
    try {
      const saved = await hospitalApi.createMany(parsed);
      toast.success(`Imported ${saved?.length ?? parsed.length} hospital(s).`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Admin / Bulk operations</div>
          <h1 className="page-title">Data tools</h1>
          <p className="page-desc">
            Bulk import and bulk delete routes. These act on many records at once — the danger
            zone below cannot be undone.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 24 }}>
        <h3 style={{ fontSize: 15, marginBottom: 6 }}>Bulk import (POST /savemulti)</h3>
        <p className="hint-text" style={{ marginTop: 0, marginBottom: 12 }}>
          Paste a JSON array of hospital objects to create several records in one request.
        </p>
        <form onSubmit={handleBulkImport}>
          {bulkError && <div className="form-error">{bulkError}</div>}
          <textarea
            className="input"
            style={{ width: '100%', minHeight: 160, fontFamily: 'var(--font-mono)', fontSize: 12.5 }}
            value={bulkJson}
            onChange={(e) => setBulkJson(e.target.value)}
            spellCheck={false}
          />
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" disabled={busy}>
              {busy ? 'Importing…' : 'Import hospitals'}
            </button>
          </div>
        </form>
      </div>

      <div className="danger-zone">
        <div className="danger-zone-inner">
          <div className="danger-zone-header">
            <IconAlert className="btn-icon" /> Danger zone — irreversible deletes
          </div>

          <div className="tool-card">
            <div className="tool-card-info">
              <h4>Delete by email</h4>
              <p>DELETE /delete/hospital/email/{'{email}'}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="input"
                placeholder="hospital@email.com"
                value={byEmail}
                onChange={(e) => setByEmail(e.target.value)}
              />
              <button
                className="btn btn-danger"
                disabled={!byEmail}
                onClick={() =>
                  setConfirmAction({
                    title: 'Delete hospital by email?',
                    description: `This deletes the hospital record with email "${byEmail}".`,
                    run: () =>
                      runGuarded(() => hospitalApi.deleteByEmail(byEmail), 'Hospital deleted.'),
                  })
                }
              >
                Delete
              </button>
            </div>
          </div>

          <div className="tool-card">
            <div className="tool-card-info">
              <h4>Delete by rating range</h4>
              <p>DELETE /delete/rating/{'{min}'}/{'{max}'}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="number"
                className="input"
                style={{ width: 90 }}
                placeholder="Min"
                value={rangeMin}
                onChange={(e) => setRangeMin(e.target.value)}
              />
              <input
                type="number"
                className="input"
                style={{ width: 90 }}
                placeholder="Max"
                value={rangeMax}
                onChange={(e) => setRangeMax(e.target.value)}
              />
              <button
                className="btn btn-danger"
                disabled={rangeMin === '' || rangeMax === ''}
                onClick={() =>
                  setConfirmAction({
                    title: 'Delete hospitals in rating range?',
                    description: `This deletes every hospital with a rating between ${rangeMin} and ${rangeMax}.`,
                    run: () =>
                      runGuarded(
                        () => hospitalApi.deleteByRatingBetween(rangeMin, rangeMax),
                        'Matching hospitals deleted.'
                      ),
                  })
                }
              >
                Delete
              </button>
            </div>
          </div>

          <div className="tool-card">
            <div className="tool-card-info">
              <h4>Delete rating greater than</h4>
              <p>DELETE /delete/rating/graterrating/{'{rating}'}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="number"
                className="input"
                style={{ width: 90 }}
                placeholder="Rating"
                value={gRating}
                onChange={(e) => setGRating(e.target.value)}
              />
              <button
                className="btn btn-danger"
                disabled={gRating === ''}
                onClick={() =>
                  setConfirmAction({
                    title: 'Delete highly rated hospitals?',
                    description: `This deletes every hospital with a rating greater than ${gRating}.`,
                    run: () =>
                      runGuarded(
                        () => hospitalApi.deleteByRatingGreaterThan(gRating),
                        'Matching hospitals deleted.'
                      ),
                  })
                }
              >
                Delete
              </button>
            </div>
          </div>

          <div className="tool-card">
            <div className="tool-card-info">
              <h4>Delete rating greater than + location</h4>
              <p>DELETE /delete-by-rating-and-location/{'{rating}'}/{'{location}'}</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="number"
                className="input"
                style={{ width: 90 }}
                placeholder="Rating"
                value={gRatingLoc.rating}
                onChange={(e) => setGRatingLoc((v) => ({ ...v, rating: e.target.value }))}
              />
              <input
                className="input"
                style={{ width: 140 }}
                placeholder="Location"
                value={gRatingLoc.location}
                onChange={(e) => setGRatingLoc((v) => ({ ...v, location: e.target.value }))}
              />
              <button
                className="btn btn-danger"
                disabled={gRatingLoc.rating === '' || !gRatingLoc.location}
                onClick={() =>
                  setConfirmAction({
                    title: 'Delete filtered hospitals?',
                    description: `This deletes hospitals in "${gRatingLoc.location}" with a rating greater than ${gRatingLoc.rating}.`,
                    run: () =>
                      runGuarded(
                        () =>
                          hospitalApi.deleteByRatingGreaterThanAndLocation(
                            gRatingLoc.rating,
                            gRatingLoc.location
                          ),
                        'Matching hospitals deleted.'
                      ),
                  })
                }
              >
                Delete
              </button>
            </div>
          </div>

          <div className="tool-card">
            <div className="tool-card-info">
              <h4>Delete ALL hospitals</h4>
              <p>DELETE /deleteAll — wipes the entire directory</p>
            </div>
            <button
              className="btn btn-danger-solid"
              onClick={() =>
                setConfirmAction({
                  title: 'Delete every hospital?',
                  description:
                    'This permanently removes every hospital, address, and doctor record in the system. This cannot be undone.',
                  requireTyped: 'DELETE ALL',
                  run: () => runGuarded(() => hospitalApi.deleteAll(), 'All hospitals deleted.'),
                })
              }
            >
              Delete all
            </button>
          </div>
        </div>
      </div>

      {confirmAction && (
        <ConfirmDialog
          title={confirmAction.title}
          description={confirmAction.description}
          requireTyped={confirmAction.requireTyped}
          confirmLabel="Delete"
          onConfirm={confirmAction.run}
          onCancel={() => setConfirmAction(null)}
        />
      )}
    </div>
  );
}
