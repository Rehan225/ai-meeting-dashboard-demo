import React from 'react';
import { MeetingProvider, useMeetings } from './context/MeetingContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import UploadMeeting from './pages/UploadMeeting';
import MeetingsList from './pages/MeetingsList';
import MeetingDetails from './pages/MeetingDetails';
import SearchPage from './pages/SearchPage';
import ActionItemsKanban from './pages/ActionItemsKanban';
import NotificationsPage from './pages/NotificationsPage';
import SystemMonitoring from './pages/SystemMonitoring';
import Settings from './pages/Settings';
import './App.css';

function MainAppContent() {
  const { activePage } = useMeetings();

  const renderActivePage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard />;
      case 'upload':
        return <UploadMeeting />;
      case 'meetings':
        return <MeetingsList />;
      case 'meeting-details':
        return <MeetingDetails />;
      case 'search':
        return <SearchPage />;
      case 'action-items':
        return <ActionItemsKanban />;
      case 'notifications':
        return <NotificationsPage />;
      case 'monitoring':
        return <SystemMonitoring />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return <Layout>{renderActivePage()}</Layout>;
}

export default function App() {
  return (
    <MeetingProvider>
      <MainAppContent />
    </MeetingProvider>
  );
}
