import { useEffect, useRef } from 'react';
import { AppProvider, useUI, useApp } from './contexts/AppContext';
import { Layout } from './components/layout';
import { TutorialPanel } from './components/tutorial';
import { Dashboard } from './components/dashboard';
import { TestingLab } from './components/lab';
import { LandingPage } from './components/landing';
import { ShowcasePage } from './components/showcase';
import { tutorials } from './data/tutorials';

function AppContent() {
  const { activeTab, setActiveTab } = useUI();
  const { state } = useApp();
  const hasRedirectedRef = useRef(false);

  // Redirect to Dashboard if any service is healthy on initial load
  useEffect(() => {
    if (hasRedirectedRef.current) return;

    const anyServiceHealthy = Object.values(state.services).some(
      (service) => service.status === 'healthy'
    );

    if (anyServiceHealthy && activeTab === 'welcome') {
      hasRedirectedRef.current = true;
      setActiveTab('dashboard');
    }
  }, [state.services, activeTab, setActiveTab]);

  // Scroll to top when switching pages
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'welcome':
        return <LandingPage />;
      case 'tutorial':
        return <TutorialPanel tutorials={tutorials} />;
      case 'dashboard':
        return <Dashboard />;
      case 'lab':
        return <TestingLab />;
      case 'showcase':
        return <ShowcasePage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <Layout>
      {renderContent()}
    </Layout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
