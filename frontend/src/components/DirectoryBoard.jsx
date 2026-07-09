import React, { useMemo } from 'react';

export default function DirectoryBoard({ hospitals }) {
  const stats = useMemo(() => {
    const total = hospitals.length;
    const avgRating = total ? (hospitals.reduce((s, h) => s + (Number(h.rating) || 0), 0) / total).toFixed(1) : '0.0';
    const locations = new Set(hospitals.map((h) => (h.location || '').trim().toLowerCase()).filter(Boolean)).size;
    const doctors = hospitals.reduce((s, h) => s + (h.doctors?.length || 0), 0);
    return { total, avgRating, locations, doctors };
  }, [hospitals]);

  return (
    <div className="directory-board">
      <div className="board-stat">
        <div className="board-stat-label">Registered hospitals</div>
        <div className="board-stat-value">{stats.total}</div>
      </div>
      <div className="board-stat">
        <div className="board-stat-label">Average rating</div>
        <div className="board-stat-value">
          {stats.avgRating}
          <span className="unit">/ 5</span>
        </div>
      </div>
      <div className="board-stat">
        <div className="board-stat-label">Locations served</div>
        <div className="board-stat-value">{stats.locations}</div>
      </div>
      <div className="board-stat">
        <div className="board-stat-label">Doctors on record</div>
        <div className="board-stat-value">{stats.doctors}</div>
      </div>
    </div>
  );
}
