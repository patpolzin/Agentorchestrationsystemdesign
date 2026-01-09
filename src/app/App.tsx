import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/views/DashboardView';
import { AgentsView } from './components/views/AgentsView';
import { ProjectsView } from './components/views/ProjectsView';
import { TrainingView } from './components/views/TrainingView';
import { MessagesView } from './components/views/MessagesView';
import { SettingsView } from './components/views/SettingsView';
import { ThemeProvider } from './components/ThemeProvider';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'agents':
        return <AgentsView />;
      case 'projects':
        return <ProjectsView />;
      case 'training':
        return <TrainingView />;
      case 'messages':
        return <MessagesView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-[var(--background-gradient-from)] to-[var(--background-gradient-to)]">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        
        {/* Main Content */}
        <div className="ml-64 p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}