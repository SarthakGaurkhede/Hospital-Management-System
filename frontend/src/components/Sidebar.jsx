import React from 'react';
import { IconGrid, IconSearch, IconTools } from './icons';

const NAV = [
  { key: 'directory', label: 'Directory', tag: 'ALL', Icon: IconGrid },
  { key: 'search', label: 'Search Console', tag: 'FIND', Icon: IconSearch },
  { key: 'tools', label: 'Data Tools', tag: 'ADMIN', Icon: IconTools },
];

export default function Sidebar({ page, onNavigate, apiStatus }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">MD</div>
        <div className="brand-text">
          <div className="brand-name">MedDirectory</div>
          <div className="brand-sub">Hospital console</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map(({ key, label, tag, Icon }) => (
          <button
            key={key}
            className={`nav-item ${page === key ? 'active' : ''}`}
            onClick={() => onNavigate(key)}
          >
            <Icon className="nav-icon" />
            {label}
            <span className="nav-tag">{tag}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-status">
        <span className={`status-dot ${apiStatus === 'online' ? 'online' : 'offline'}`} />
        {apiStatus === 'online' ? 'Backend connected' : apiStatus === 'checking' ? 'Checking backend…' : 'Backend unreachable'}
      </div>
    </aside>
  );
}
