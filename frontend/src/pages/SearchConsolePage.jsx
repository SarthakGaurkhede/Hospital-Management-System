import React, { useState } from 'react';
import { hospitalApi } from '../api/hospitalApi';
import { useToast } from '../context/ToastContext';
import HospitalCard from '../components/HospitalCard';
import ConfirmDialog from '../components/ConfirmDialog';
import HospitalFormModal from '../components/HospitalFormModal';

const MODES = [
  { key: 'byName', label: 'By name' },
  { key: 'byLocation', label: 'By location' },
  { key: 'nameAndLocation', label: 'Name + location' },
  { key: 'nameOrLocation', label: 'Name or location' },
  { key: 'ratingGt', label: 'Rating greater than' },
  { key: 'ratingLt', label: 'Rating less than' },
  { key: 'ratingBetween', label: 'Rating range' },
  { key: 'locationAndRange', label: 'Location + rating range' },
  { key: 'sorted', label: 'Sort by rating (asc)' },
];

export default function SearchConsolePage() {
  const toast = useToast();
  const [mode, setMode] = useState('byName');
  const [fields, setFields] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [editHospital, setEditHospital] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [saving, setSaving] = useState(false);

  const setField = (key, value) => setFields((f) => ({ ...f, [key]: value }));

  const runSearch = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      let data;
      switch (mode) {
        case 'byName':
          data = await hospitalApi.getByName(fields.name || '');
          break;
        case 'byLocation':
          data = await hospitalApi.getByLocation(fields.location || '');
          break;
        case 'nameAndLocation':
          data = await hospitalApi.getByNameAndLocation(fields.name || '', fields.location || '');
          break;
        case 'nameOrLocation':
          data = await hospitalApi.getByNameOrLocation(fields.name || '', fields.location || '');
          break;
        case 'ratingGt':
          data = await hospitalApi.getRatingGreaterThan(fields.rating ?? 0);
          break;
        case 'ratingLt':
          data = await hospitalApi.getRatingLessThan(fields.rating ?? 5);
          break;
        case 'ratingBetween':
          data = await hospitalApi.getRatingBetween(fields.min ?? 0, fields.max ?? 5);
          break;
        case 'locationAndRange':
          data = await hospitalApi.getInLocationAndRange(
            fields.location || '',
            fields.min ?? 0,
            fields.max ?? 5
          );
          break;
        case 'sorted':
          data = await hospitalApi.getSortedByRatingAsc();
          break;
        default:
          data = [];
      }
      setResults(Array.isArray(data) ? data : data ? [data] : []);
    } catch (err) {
      setResults([]);
      if (err.status === 404) {
        toast.error('No hospitals matched that search.');
      } else {
        toast.error(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveEdit = async (payload) => {
    setSaving(true);
    try {
      await hospitalApi.update(editHospital.id, payload);
      toast.success(`${payload.name} updated.`);
      setEditHospital(null);
      runSearch();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await hospitalApi.deleteById(pendingDelete.id);
      toast.success(`${pendingDelete.name} removed.`);
      setPendingDelete(null);
      runSearch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Search / Query builder</div>
          <h1 className="page-title">Search console</h1>
          <p className="page-desc">
            Every lookup route on the backend, in one place — from a simple name search to
            JPQL location-and-rating-range queries.
          </p>
        </div>
      </div>

      <div className="tab-row">
        {MODES.map((m) => (
          <button
            key={m.key}
            className={`tab-btn ${mode === m.key ? 'active' : ''}`}
            onClick={() => {
              setMode(m.key);
              setResults(null);
              setSearched(false);
            }}
          >
            {m.label}
          </button>
        ))}
      </div>

      <form className="search-panel" onSubmit={runSearch}>
        <div className="search-panel-row">
          {(mode === 'byName' || mode === 'nameAndLocation' || mode === 'nameOrLocation') && (
            <div className="field-inline">
              <label>Name</label>
              <input
                className="input"
                value={fields.name || ''}
                onChange={(e) => setField('name', e.target.value)}
                placeholder="Hospital name"
              />
            </div>
          )}

          {(mode === 'byLocation' ||
            mode === 'nameAndLocation' ||
            mode === 'nameOrLocation' ||
            mode === 'locationAndRange') && (
            <div className="field-inline">
              <label>Location</label>
              <input
                className="input"
                value={fields.location || ''}
                onChange={(e) => setField('location', e.target.value)}
                placeholder="City / area"
              />
            </div>
          )}

          {(mode === 'ratingGt' || mode === 'ratingLt') && (
            <div className="field-inline">
              <label>Rating threshold</label>
              <input
                type="number"
                className="input"
                value={fields.rating ?? ''}
                onChange={(e) => setField('rating', e.target.value)}
                placeholder="e.g. 3"
              />
            </div>
          )}

          {(mode === 'ratingBetween' || mode === 'locationAndRange') && (
            <>
              <div className="field-inline">
                <label>Min rating</label>
                <input
                  type="number"
                  className="input"
                  value={fields.min ?? ''}
                  onChange={(e) => setField('min', e.target.value)}
                />
              </div>
              <div className="field-inline">
                <label>Max rating</label>
                <input
                  type="number"
                  className="input"
                  value={fields.max ?? ''}
                  onChange={(e) => setField('max', e.target.value)}
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching…' : 'Run search'}
          </button>
        </div>

        {mode === 'sorted' && (
          <p className="hint-text">Returns every hospital, ordered by rating ascending via a native SQL query.</p>
        )}
        {mode === 'nameAndLocation' && (
          <p className="hint-text">Matches hospitals where BOTH name and location match exactly.</p>
        )}
        {mode === 'nameOrLocation' && (
          <p className="hint-text">Matches hospitals where EITHER name or location matches.</p>
        )}
        {mode === 'locationAndRange' && (
          <p className="hint-text">JPQL query: location equals, and rating falls within the given range.</p>
        )}
      </form>

      {searched && !loading && results?.length === 0 && (
        <div className="empty-state">
          <h3>No matches</h3>
          <p>Try adjusting the search fields above.</p>
        </div>
      )}

      {results?.map((h) => (
        <HospitalCard
          key={h.id}
          hospital={h}
          onEdit={(hospital) => setEditHospital(hospital)}
          onDelete={(hospital) => setPendingDelete(hospital)}
        />
      ))}

      {editHospital && (
        <HospitalFormModal
          initial={editHospital}
          saving={saving}
          onSave={handleSaveEdit}
          onCancel={() => setEditHospital(null)}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Remove hospital?"
          description={`This permanently deletes "${pendingDelete.name}" (#${pendingDelete.id}).`}
          confirmLabel="Delete"
          onConfirm={handleDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
}
