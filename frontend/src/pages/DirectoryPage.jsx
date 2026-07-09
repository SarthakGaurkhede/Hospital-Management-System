import React, { useEffect, useMemo, useState } from 'react';
import { hospitalApi, emptyHospital } from '../api/hospitalApi';
import { useToast } from '../context/ToastContext';
import DirectoryBoard from '../components/DirectoryBoard';
import HospitalCard from '../components/HospitalCard';
import HospitalFormModal from '../components/HospitalFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import { IconPlus, IconSearch } from '../components/icons';

export default function DirectoryPage() {
  const toast = useToast();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [modalState, setModalState] = useState(null); // null | { mode: 'add' | 'edit', hospital }
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [loadError, setLoadError] = useState('');

  const load = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const data = await hospitalApi.getAll();
      setHospitals(data || []);
    } catch (err) {
      setLoadError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return hospitals;
    const q = query.trim().toLowerCase();
    return hospitals.filter(
      (h) => h.name?.toLowerCase().includes(q) || h.location?.toLowerCase().includes(q)
    );
  }, [hospitals, query]);

  const handleSave = async (payload) => {
    setSaving(true);
    try {
      if (modalState.mode === 'edit') {
        await hospitalApi.update(modalState.hospital.id, payload);
        toast.success(`${payload.name} updated.`);
      } else {
        await hospitalApi.create(payload);
        toast.success(`${payload.name} added to the directory.`);
      }
      setModalState(null);
      load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    try {
      await hospitalApi.deleteById(pendingDelete.id);
      toast.success(`${pendingDelete.name} removed.`);
      setPendingDelete(null);
      load();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">Directory / All records</div>
          <h1 className="page-title">Hospital directory</h1>
          <p className="page-desc">
            Every registered hospital, its address, and its listed doctors — pulled live from the
            HospitalController REST API.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setModalState({ mode: 'add', hospital: emptyHospital() })}>
          <IconPlus className="btn-icon" /> Add hospital
        </button>
      </div>

      <DirectoryBoard hospitals={hospitals} />

      <div className="toolbar">
        <div className="search-input-wrap">
          <IconSearch />
          <input
            className="input"
            placeholder="Quick filter by name or location…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button className="btn btn-ghost btn-sm" onClick={load}>
          Refresh
        </button>
      </div>

      {loading && (
        <div className="card" style={{ padding: 24 }}>
          <div className="skeleton" style={{ height: 18, width: '40%', marginBottom: 10 }} />
          <div className="skeleton" style={{ height: 14, width: '65%' }} />
        </div>
      )}

      {!loading && loadError && (
        <div className="empty-state">
          <h3>Couldn't reach the backend</h3>
          <p>{loadError}</p>
        </div>
      )}

      {!loading && !loadError && filtered.length === 0 && (
        <div className="empty-state">
          <h3>{hospitals.length === 0 ? 'No hospitals yet' : 'No matches'}</h3>
          <p>
            {hospitals.length === 0
              ? 'Add your first hospital to populate the directory.'
              : 'Try a different name or location.'}
          </p>
        </div>
      )}

      {!loading &&
        filtered.map((h) => (
          <HospitalCard
            key={h.id}
            hospital={h}
            onEdit={(hospital) => setModalState({ mode: 'edit', hospital })}
            onDelete={(hospital) => setPendingDelete(hospital)}
          />
        ))}

      {modalState && (
        <HospitalFormModal
          initial={modalState.hospital}
          saving={saving}
          onSave={handleSave}
          onCancel={() => setModalState(null)}
        />
      )}

      {pendingDelete && (
        <ConfirmDialog
          title="Remove hospital?"
          description={`This permanently deletes "${pendingDelete.name}" (#${pendingDelete.id}) along with its address and doctor records.`}
          confirmLabel="Delete"
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setPendingDelete(null)}
        />
      )}
    </div>
  );
}
