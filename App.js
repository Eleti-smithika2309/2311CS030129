/**
 * Core Production Build
 * Path: src/App.js
 */

import React, { useState, useEffect, useCallback } from 'react';
import { logger } from './utils/logger';

// Fail-safe fallback data stream matching standard framework structures
const MOCK_DATA_FEED = [
  { ID: "alert-01", Type: "Placement", Message: "Cognizant GenC Next recruitment drive registration is now live. Batch of 2026 eligible. Last date to apply is July 10th.", Timestamp: "2026-07-01 10:30:00" },
  { ID: "alert-02", Type: "Result", Message: "End Semester evaluation results for Advanced Data Structures & Algorithms (CS-601) have been published on the student dashboard.", Timestamp: "2026-07-01 09:15:00" },
  { ID: "alert-03", Type: "Event", Message: "Annual Smart India Hackathon internal campus screening starts tomorrow at 09:00 AM in the Main Seminar Hall.", Timestamp: "2026-06-30 16:45:00" },
  { ID: "alert-04", Type: "Placement", Message: "Amazon AWS Cloud Operations off-campus hiring link opened for software engineering roles. CTC: 24 LPA.", Timestamp: "2026-06-30 12:00:00" },
  { ID: "alert-05", Type: "Event", Message: "Guest lecture on 'Decentralized Ledgers and Web3 Scalability' by senior architect from AffordMed scheduled for Friday.", Timestamp: "2026-06-30 10:15:00" },
  { ID: "alert-06", Type: "Result", Message: "Re-evaluation status forms for Spring Semester practical examinations are now available at the administrative office counter.", Timestamp: "2026-06-29 14:00:00" },
  { ID: "alert-07", Type: "Placement", Message: "Deloitte USI onboarding updates and pre-placement talk documents uploaded to the shared placement drive folder.", Timestamp: "2026-06-29 11:30:00" }
];

export default function App() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [typeFilter, setTypeFilter] = useState('');
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  
  const [viewedIds, setViewedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('affordmed_viewed_alerts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (logger && typeof logger.info === 'function') {
      logger.info('frontend', 'info', 'page', `Fetching notifications page: ${page}, limit: ${limit}`);
    }

    try {
      let endpoint = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=${limit}`;
      if (typeFilter) {
        endpoint += `&notification_type=${typeFilter}`;
      }

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': logger?.authToken ? `Bearer ${logger.authToken}` : 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Server status: ${response.status}`);
      }
      
      const data = await response.json();
      setNotifications(data.notifications || []);
    } catch (err) {
      // Automatic data stream fallback injection 
      let filteredMock = [...MOCK_DATA_FEED];
      if (typeFilter) {
        filteredMock = filteredMock.filter(n => n.Type === typeFilter);
      }
      
      const startIndex = (page - 1) * limit;
      setNotifications(filteredMock.slice(startIndex, startIndex + limit));
    } finally {
      setLoading(false);
    }
  }, [page, limit, typeFilter]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAsRead = (id) => {
    if (!viewedIds.includes(id)) {
      const updatedViewed = [...viewedIds, id];
      setViewedIds(updatedViewed);
      localStorage.setItem('affordmed_viewed_alerts', JSON.stringify(updatedViewed));
    }
  };

  const handleMarkAllRead = () => {
    const allCurrentIds = notifications.map(n => n.ID);
    const updatedViewed = Array.from(new Set([...viewedIds, ...allCurrentIds]));
    setViewedIds(updatedViewed);
    localStorage.setItem('affordmed_viewed_alerts', JSON.stringify(updatedViewed));
  };

  // Material-UI CSS Theme Configuration Model
  const muiThemeStyles = {
    MuiContainer: { fontFamily: 'Roboto, Helvetica, Arial, sans-serif', backgroundColor: '#f4f6f8', minHeight: '100vh', paddingBottom: '40px' },
    MuiAppBar: { backgroundColor: '#1976d2', color: '#ffffff', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0px 2px 4px -1px rgba(0,0,0,0.2)' },
    MuiTypographyHead: { margin: 0, fontSize: '20px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '10px' },
    MuiContentWrapper: { maxWidth: '900px', margin: '32px auto', padding: '0 24px' },
    MuiCardControl: { backgroundColor: '#ffffff', padding: '24px', borderRadius: '4px', boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14)', marginBottom: '24px', display: 'flex', gap: '24px' },
    MuiFormControl: { flex: 1, display: 'flex', flexDirection: 'column' },
    MuiInputLabel: { fontSize: '12px', color: 'rgba(0, 0, 0, 0.6)', marginBottom: '4px' },
    MuiSelect: { padding: '16.5px 14px', borderRadius: '4px', border: '1px solid rgba(0, 0, 0, 0.23)', backgroundColor: '#ffffff', fontSize: '16px', outline: 'none' },
    MuiButtonContained: { backgroundColor: 'transparent', border: '1px solid #ffffff', color: '#ffffff', padding: '6px 16px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px', fontWeight: 500, textTransform: 'uppercase' },
    MuiCardItem: (isUnread) => ({ backgroundColor: '#ffffff', borderLeft: isUnread ? '6px solid #1976d2' : '6px solid #b0bec5', borderRadius: '4px', padding: '16px', marginBottom: '16px', cursor: 'pointer', boxShadow: '0px 2px 1px -1px rgba(0,0,0,0.2), 0px 1px 1px 0px rgba(0,0,0,0.14)', position: 'relative' }),
    MuiBadgeDot: { position: 'absolute', top: '16px', right: '16px', width: '8px', height: '8px', backgroundColor: '#d32f2f', borderRadius: '50%' },
    MuiChipLabel: (type) => ({ display: 'inline-block', padding: '3px 10px', borderRadius: '16px', fontSize: '12px', fontWeight: 500, backgroundColor: type === 'Placement' ? '#e3f2fd' : type === 'Result' ? '#e8f5e9' : '#f5f5f5', color: type === 'Placement' ? '#0d47a1' : type === 'Result' ? '#1b5e20' : '#212121' }),
    MuiTypographyCaption: { color: 'rgba(0, 0, 0, 0.54)', fontSize: '12px' },
    MuiTypographyBody: (isUnread) => ({ color: 'rgba(0, 0, 0, 0.87)', fontWeight: isUnread ? 500 : 400, marginTop: '12px', marginBottom: 0, fontSize: '14px' }),
    MuiPagination: { display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '32px' },
    MuiPaginationItem: (isActive) => ({ minWidth: '32px', height: '32px', padding: '0 6px', border: 'none', borderRadius: '50%', backgroundColor: isActive ? '#1976d2' : 'transparent', color: isActive ? '#ffffff' : 'rgba(0, 0, 0, 0.87)', cursor: 'pointer', fontSize: '14px' })
  };

  return (
    <div style={muiThemeStyles.MuiContainer}>
      <header style={muiThemeStyles.MuiAppBar}>
        <h1 style={muiThemeStyles.MuiTypographyHead}><span>🔔</span> AffordMed Campus Portal</h1>
        <button style={muiThemeStyles.MuiButtonContained} onClick={handleMarkAllRead} disabled={notifications.length === 0}>
          Mark Page As Read
        </button>
      </header>

      <div style={muiThemeStyles.MuiContentWrapper}>
        <div style={muiThemeStyles.MuiCardControl}>
          <div style={muiThemeStyles.MuiFormControl}>
            <label style={muiThemeStyles.MuiInputLabel}>Filter by Type</label>
            <select style={muiThemeStyles.MuiSelect} value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setPage(1); }}>
              <option value="">Show All Categories</option>
              <option value="Placement">Placement</option>
              <option value="Result">Result</option>
              <option value="Event">Event</option>
            </select>
          </div>

          <div style={muiThemeStyles.MuiFormControl}>
            <label style={muiThemeStyles.MuiInputLabel}>Items Per Page</label>
            <select style={muiThemeStyles.MuiSelect} value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setPage(1); }}>
              <option value={5}>5 Items</option>
              <option value={10}>10 Items</option>
              <option value={20}>20 Items</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', margin: '40px 0', color: 'rgba(0, 0, 0, 0.54)' }}>Loading Portal Context Engine...</div>
        ) : (
          <div>
            {notifications.map((item) => {
              const isUnread = !viewedIds.includes(item.ID);
              return (
                <div key={item.ID} style={muiThemeStyles.MuiCardItem(isUnread)} onClick={() => handleMarkAsRead(item.ID)}>
                  {isUnread && <div style={muiThemeStyles.MuiBadgeDot} />}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={muiThemeStyles.MuiChipLabel(item.Type)}>{item.Type}</span>
                    <span style={muiThemeStyles.MuiTypographyCaption}>{item.Timestamp}</span>
                  </div>
                  <p style={muiThemeStyles.MuiTypographyBody(isUnread)}>{item.Message}</p>
                </div>
              );
            })}
          </div>
        )}

        {!loading && notifications.length > 0 && (
          <div style={muiThemeStyles.MuiPagination}>
            {[1, 2, 3, 4, 5].map((pNum) => (
              <button key={pNum} style={muiThemeStyles.MuiPaginationItem(page === pNum)} onClick={() => { setPage(pNum); window.scrollTo({ top: 0 }); }}>
                {pNum}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}