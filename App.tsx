import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import SplashScreen from './components/SplashScreen';

function App() {
  const [loading, setLoading] = useState(true);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  useEffect(() => {
    // Reduce splash screen time for faster startup
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300); // 0.3 seconds splash screen

    return () => clearTimeout(timer);
  }, []);

  const handleSelectDocument = (id: string | 'new') => {
    setSelectedDocId(id);
  };

  const handleBack = () => {
    setSelectedDocId(null);
  };

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <div className="App">
      {selectedDocId ? (
        <Editor documentId={selectedDocId} onBack={handleBack} />
      ) : (
        <Dashboard onSelectDocument={handleSelectDocument} />
      )}
    </div>
  );
}

export default App;