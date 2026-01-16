import { useMemo, useState } from 'react';
import AppLayout, { NavigationKey } from './layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';

const App = () => {
  const [activeKey, setActiveKey] = useState<NavigationKey>('editor');

  const content = useMemo(() => {
    switch (activeKey) {
      case 'dashboard':
        return <Dashboard />;
      case 'projects':
        return <Dashboard variant="projects" />;
      case 'equipment':
        return <Dashboard variant="equipment" />;
      case 'editor':
      default:
        return <Editor />;
    }
  }, [activeKey]);

  return (
    <AppLayout activeKey={activeKey} onSelect={setActiveKey}>
      {content}
    </AppLayout>
  );
};

export default App;
