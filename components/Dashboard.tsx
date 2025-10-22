import React from 'react';
import { PlusIcon } from './icons/PlusIcon';
import { DocumentIcon } from './icons/DocumentIcon';
import { HooqleLogoIcon } from './icons/HooqleLogoIcon';

interface DocSummary {
  id: string;
  title: string;
  createdAt: string;
}

interface DashboardProps {
  onSelectDocument: (id: string | 'new') => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectDocument }) => {
  const [documents, setDocuments] = React.useState<DocSummary[]>([]);

  React.useEffect(() => {
    const savedDocs = localStorage.getItem('hooqle-docs');
    if (savedDocs) {
      try {
        const parsedDocs = JSON.parse(savedDocs);
        if (Array.isArray(parsedDocs)) {
            setDocuments(parsedDocs);
        }
      } catch (error) {
        console.error("Failed to parse documents from local storage", error);
        localStorage.removeItem('hooqle-docs'); // Clear corrupted data
        setDocuments([]);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 flex flex-col">
      <header className="bg-white dark:bg-gray-700 shadow-md p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <HooqleLogoIcon width="40" height="40" />
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Hooqle Documents</h1>
        </div>
      </header>
      <main className="flex-grow w-full">
        <div className="max-w-4xl mx-auto p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <button
                onClick={() => onSelectDocument('new')}
                className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors h-40"
            >
                <PlusIcon />
                <span className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-200">New Document</span>
            </button>
            {documents.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map(doc => (
                <div
                key={doc.id}
                onClick={() => onSelectDocument(doc.id)}
                className="group relative flex flex-col p-4 bg-white dark:bg-gray-700 rounded-lg shadow cursor-pointer hover:shadow-lg transition-shadow h-40"
                >
                <div className="flex-grow text-gray-300 dark:text-gray-500 mb-2">
                    <DocumentIcon />
                </div>
                <div className="flex-shrink-0">
                    <h3 className="text-md font-semibold text-gray-800 dark:text-white truncate">{doc.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(doc.createdAt).toLocaleDateString()}</p>
                </div>
                </div>
            ))}
            </div>
        </div>
      </main>
      <footer className="text-center py-4">
        <p className="text-xs text-gray-500 dark:text-gray-400">
            © Hooqle Company Private Limited
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;