// Reuse ErrorBoundary from original file
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-xl">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-slate-900 text-white rounded hover:bg-slate-800"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Saved Searches Component (Simple version in App to keep files manageable, or strictly follow modularity)
// Since requirements asked for modularity, let's include it here as a simpler internal component 
// or if it grows large, move it. For now, let's implement the view logic in App.

function SavedSearchesView() {
    const [searches, setSearches] = React.useState([]);

    React.useEffect(() => {
        setSearches(Storage.getSavedSearches());
    }, []);

    const handleDelete = (id) => {
        const updated = searches.filter(s => s.id !== id);
        Storage.saveSavedSearches(updated);
        setSearches(updated);
    };

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-2xl font-bold text-slate-900">Saved Searches</h1>
                <p className="text-slate-500">Quickly access your frequent search criteria.</p>
            </header>

            {searches.length === 0 ? (
                <Card className="text-center py-12">
                     <div className="icon-bookmark text-slate-300 w-12 h-12 mx-auto mb-3"></div>
                    <p className="text-slate-500">You haven't saved any searches yet.</p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searches.map(search => (
                        <Card key={search.id} className="relative group">
                            <button 
                                onClick={() => handleDelete(search.id)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <div className="icon-trash w-4 h-4"></div>
                            </button>
                            <h3 className="font-bold text-lg text-slate-900 mb-2">{search.name}</h3>
                            <div className="space-y-2 text-sm text-slate-600 mb-4">
                                <div className="flex items-center">
                                    <div className="icon-search w-3 h-3 mr-2"></div>
                                    <span>Query: "{search.filters.searchTerm || 'Any'}"</span>
                                </div>
                                <div className="flex items-center">
                                    <div className="icon-list-filter w-3 h-3 mr-2"></div>
                                    <span>Industry: {search.filters.selectedIndustry}</span>
                                </div>
                            </div>
                            <div className="text-xs text-slate-400 mt-4 pt-4 border-t border-slate-100">
                                Saved on {new Date(search.createdAt).toLocaleDateString()}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}

function App() {
  // State for "Routing"
  const [currentView, setCurrentView] = React.useState('dashboard');
  const [selectedCompanyId, setSelectedCompanyId] = React.useState(null);

  const handleNavigate = (viewId) => {
    setCurrentView(viewId);
    setSelectedCompanyId(null); // Reset detail view when changing main tabs
    window.scrollTo(0,0);
  };

  const handleSelectCompany = (id) => {
      setSelectedCompanyId(id);
      setCurrentView('companies'); // Ensure we are in the companies "context" but showing detail
      window.scrollTo(0,0);
  };

  const handleBackToSearch = () => {
      setSelectedCompanyId(null);
  };

  // Render content based on state
  const renderContent = () => {
      // Special case: Detail view overlaying Companies view logic
      if (selectedCompanyId) {
          return <CompanyProfile companyId={selectedCompanyId} onBack={handleBackToSearch} />;
      }

      switch (currentView) {
          case 'dashboard':
              return <Dashboard onViewAllCompanies={() => handleNavigate('companies')} />;
          case 'companies':
              return <CompanyList onSelectCompany={handleSelectCompany} />;
          case 'lists':
              return <Lists onSelectCompany={handleSelectCompany} />;
          case 'saved':
              return <SavedSearchesView />;
          default:
              return <Dashboard onViewAllCompanies={() => handleNavigate('companies')} />;
      }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900" data-name="app-root">
        {/* Sidebar */}
        <Sidebar currentView={currentView} onChangeView={handleNavigate} />

        {/* Main Content Area */}
        <main className="flex-1 ml-[var(--sidebar-width)] transition-all duration-300">
            {/* Top Navbar Placeholder / Search Global */}
            <header className="h-[var(--header-height)] bg-white border-b border-slate-200 sticky top-0 z-20 px-8 flex items-center justify-between shadow-sm">
                <div className="w-96 relative">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <div className="icon-search text-slate-400 w-4 h-4"></div>
                    </div>
                    <input 
                        type="text" 
                        placeholder="Global search..." 
                        className="block w-full rounded-md border-0 py-1.5 pl-10 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 bg-slate-50"
                    />
                </div>
                <div className="flex items-center gap-4">
                    <button className="relative p-2 text-slate-400 hover:text-slate-600">
                        <div className="icon-bell w-5 h-5"></div>
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                    <div className="h-6 w-px bg-slate-200"></div>
                     <button className="text-sm font-medium text-slate-600 hover:text-slate-900">
                        Help
                    </button>
                </div>
            </header>

            {/* Page Content */}
            <div className="p-8 max-w-7xl mx-auto">
                {renderContent()}
            </div>
        </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);