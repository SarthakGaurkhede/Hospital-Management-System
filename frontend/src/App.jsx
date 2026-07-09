import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import DirectoryPage from './pages/DirectoryPage';
import SearchConsolePage from './pages/SearchConsolePage';
import DataToolsPage from './pages/DataToolsPage';
import { hospitalApi } from './api/hospitalApi';

const PAGES = {
  directory: DirectoryPage,
  search: SearchConsolePage,
  tools: DataToolsPage,
};

export default function App() {
  const [page, setPage] = useState('directory');
  const [apiStatus, setApiStatus] = useState('checking');

  useEffect(() => {
    let cancelled = false;
    hospitalApi
      .getAll()
      .then(() => !cancelled && setApiStatus('online'))
      .catch(() => !cancelled && setApiStatus('offline'));
    return () => {
      cancelled = true;
    };
  }, []);

  const Page = PAGES[page] || DirectoryPage;

  return (
    <div className="app-shell">
      <Sidebar page={page} onNavigate={setPage} apiStatus={apiStatus} />
      <main className="main-content">
        <Page />
      </main>
    </div>
  );
}
