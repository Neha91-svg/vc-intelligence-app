function CompanyList({ onSelectCompany }) {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [selectedIndustry, setSelectedIndustry] = React.useState('All');
    const [companies, setCompanies] = React.useState([]);
    const [savedSearches, setSavedSearches] = React.useState([]);
    const [showSaveSearchModal, setShowSaveSearchModal] = React.useState(false);
    const [newSearchName, setNewSearchName] = React.useState('');
    const [toast, setToast] = React.useState(null);

    React.useEffect(() => {
        // Load initial data
        setCompanies(MOCK_COMPANIES);
        setSavedSearches(Storage.getSavedSearches());
    }, []);

    const handleSearch = (e) => setSearchTerm(e.target.value);
    
    const filteredCompanies = companies.filter(company => {
        const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                              company.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesIndustry = selectedIndustry === 'All' || company.industry === selectedIndustry;
        return matchesSearch && matchesIndustry;
    });

    const handleSaveSearch = () => {
        if (!newSearchName.trim()) return;
        const newSearch = {
            id: Date.now(),
            name: newSearchName,
            filters: { searchTerm, selectedIndustry },
            createdAt: new Date().toISOString()
        };
        const updated = [...savedSearches, newSearch];
        Storage.saveSavedSearches(updated);
        setSavedSearches(updated);
        setShowSaveSearchModal(false);
        setNewSearchName('');
        setToast({ message: "Search criteria saved successfully", type: "success" });
    };

    return (
        <div className="space-y-6" data-name="company-list-view">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Discover Companies</h1>
                    <p className="text-slate-500">Search and filter through our database of verified startups.</p>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => setShowSaveSearchModal(true)}
                        className="btn btn-secondary"
                        disabled={!searchTerm && selectedIndustry === 'All'}
                    >
                        <div className="icon-bookmark w-4 h-4 mr-2"></div>
                        Save Search
                    </button>
                    <button className="btn btn-primary">
                        <div className="icon-download w-4 h-4 mr-2"></div>
                        Export Data
                    </button>
                </div>
            </header>

            {/* Filters */}
            <Card className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <div className="icon-search text-slate-400 w-5 h-5"></div>
                        </div>
                        <input
                            type="text"
                            placeholder="Search by name, description, or keyword..."
                            className="input-field pl-10"
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                    <div>
                        <select 
                            className="input-field"
                            value={selectedIndustry}
                            onChange={(e) => setSelectedIndustry(e.target.value)}
                        >
                            <option value="All">All Industries</option>
                            {INDUSTRIES.map(ind => (
                                <option key={ind} value={ind}>{ind}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                         <select className="input-field">
                            <option>Funding Stage (Any)</option>
                            <option>Seed</option>
                            <option>Series A</option>
                            <option>Series B+</option>
                        </select>
                    </div>
                </div>
            </Card>

            {/* Results Table */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Company</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Industry</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Stage</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Funding</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredCompanies.length > 0 ? (
                                filteredCompanies.map((company) => (
                                    <tr 
                                        key={company.id} 
                                        onClick={() => onSelectCompany(company.id)}
                                        className="hover:bg-slate-50 cursor-pointer transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className={`flex-shrink-0 h-10 w-10 rounded-md flex items-center justify-center text-lg font-bold ${company.logoColor || 'bg-gray-100 text-gray-600'}`}>
                                                    {company.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-slate-900">{company.name}</div>
                                                    <div className="text-xs text-slate-500">{company.domain}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                                                {company.industry}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {company.location}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {company.fundingStage}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                            {company.totalFunding}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button className="text-indigo-600 hover:text-indigo-900 font-medium">View</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                                        <div className="flex flex-col items-center">
                                            <div className="icon-search-x w-12 h-12 text-slate-300 mb-3"></div>
                                            <p className="text-lg font-medium">No companies found</p>
                                            <p className="text-sm">Try adjusting your search or filters.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* Pagination (Mock) */}
                <div className="bg-white px-4 py-3 border-t border-slate-200 flex items-center justify-between sm:px-6">
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-slate-700">
                                Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredCompanies.length}</span> of <span className="font-medium">{filteredCompanies.length}</span> results
                            </p>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50">
                                    Previous
                                </button>
                                <button className="relative inline-flex items-center px-4 py-2 border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50">
                                    1
                                </button>
                                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-slate-300 bg-white text-sm font-medium text-slate-500 hover:bg-slate-50">
                                    Next
                                </button>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>

            {/* Save Search Modal */}
            <Modal
                isOpen={showSaveSearchModal}
                onClose={() => setShowSaveSearchModal(false)}
                title="Save Search Criteria"
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Give this search a name to easily access it later from your dashboard.
                    </p>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Search Name</label>
                        <input 
                            type="text" 
                            className="input-field" 
                            placeholder="e.g., Early Stage AI in SF"
                            value={newSearchName}
                            onChange={(e) => setNewSearchName(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button 
                            onClick={() => setShowSaveSearchModal(false)}
                            className="btn btn-secondary"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleSaveSearch}
                            className="btn btn-primary"
                        >
                            Save Search
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}