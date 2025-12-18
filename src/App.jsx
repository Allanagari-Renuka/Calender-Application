import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from './components/sidebar';
import HomePage from './components/home-page';
import CommunicationPage from './components/communication-page';
import DocumentsPage from './components/documents-page';
import MembershipsPage from './components/memberships-page';
import NotificationsPage from './components/notifications-page';
import PaymentsPage from './components/payments-page';
import PeoplePage from './components/people-page';
import ProgramsPage from './components/programs-page';
import SearchPage from './components/search-page';
import { Toaster } from './components/ui/toaster';
import { NotificationsProvider } from './components/notifications-context'

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('Home');

  const sectionToRoute = {
    'Home': '/home',
    'Programs': '/programs',
    'Events': '/home', // Assuming events are on home or need to add route
    'Memberships': '/memberships',
    'Documents': '/documents',
    'Payments': '/payments',
    'People': '/people',
    'Communication': '/communication',
    'Notifications': '/notifications',
    'Search': '/search'
  };

  const routeToSection = Object.fromEntries(
    Object.entries(sectionToRoute).map(([section, route]) => [route, section])
  );

  useEffect(() => {
    const currentSection = routeToSection[location.pathname] || 'Home';
    setActiveSection(currentSection);
  }, [location.pathname]);

  const handleSectionChange = (section) => {
    setActiveSection(section);
    const route = sectionToRoute[section];
    if (route) {
      navigate(route);
    }
  };

  return (
    <NotificationsProvider>
      <div className="flex h-screen bg-background">
        <Sidebar activeSection={activeSection} onSectionChange={handleSectionChange} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/communication" element={<CommunicationPage />} />
          <Route path="/documents" element={<DocumentsPage />} />
          <Route path="/memberships" element={<MembershipsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/search" element={<SearchPage />} />
        </Routes>
        </div>
        <Toaster />
      </div>
    </NotificationsProvider>
  );
}

export default App;
