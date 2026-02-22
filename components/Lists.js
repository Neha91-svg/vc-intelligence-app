function Lists({ onSelectCompany }) {
    const [lists, setLists] = React.useState([]);
    const [showCreateModal, setShowCreateModal] = React.useState(false);
    const [newListName, setNewListName] = React.useState('');
    const [expandedList, setExpandedList] = React.useState(null);
    const [toast, setToast] = React.useState(null);

    React.useEffect(() => {
        setLists(Storage.getLists());
    }, []);

    const handleCreateList = () => {
        if (!newListName.trim()) return;
        const newList = {
            id: Date.now(),
            name: newListName,
            companies: [], // Stores IDs
            createdAt: new Date().toLocaleDateString()
        };
        const updated = [...lists, newList];
        Storage.saveLists(updated);
        setLists(updated);
        setShowCreateModal(false);
        setNewListName('');
        setToast({ message: "List created successfully", type: "success" });
    };

    const handleDeleteList = (id) => {
        if (confirm('Are you sure you want to delete this list?')) {
            const updated = lists.filter(l => l.id !== id);
            Storage.saveLists(updated);
            setLists(updated);
            if (expandedList === id) setExpandedList(null);
            setToast({ message: "List deleted", type: "success" });
        }
    };

    const handleRemoveFromList = (listId, companyId, e) => {
        e.stopPropagation();
        const listIndex = lists.findIndex(l => l.id === listId);
        if (listIndex === -1) return;

        const updatedLists = [...lists];
        updatedLists[listIndex].companies = updatedLists[listIndex].companies.filter(id => id !== companyId);
        
        Storage.saveLists(updatedLists);
        setLists(updatedLists);
        setToast({ message: "Company removed from list", type: "success" });
    };

    const handleExportList = (list) => {
        // Create full company objects
        const exportData = list.companies
            .map(id => MOCK_COMPANIES.find(c => c.id === id))
            .filter(Boolean);
        
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `${list.name.replace(/\s+/g, '_')}_export.json`);
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
        
        setToast({ message: "Export started", type: "success" });
    };

    return (
        <div className="space-y-6" data-name="lists-view">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">My Lists</h1>
                    <p className="text-slate-500">Organize companies into custom collections.</p>
                </div>
                <button onClick={() => setShowCreateModal(true)} className="btn btn-primary">
                    <div className="icon-plus w-4 h-4 mr-2"></div>
                    Create New List
                </button>
            </header>

            {lists.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg border border-dashed border-slate-300">
                    <div className="icon-list text-slate-300 w-16 h-16 mx-auto mb-4"></div>
                    <h3 className="text-lg font-medium text-slate-900">No lists yet</h3>
                    <p className="text-slate-500 mb-6">Create your first list to start organizing companies.</p>
                    <button onClick={() => setShowCreateModal(true)} className="btn btn-secondary">
                        Create List
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {lists.map(list => (
                        <div key={list.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm transition-all">
                            {/* List Header */}
                            <div 
                                className="p-4 flex items-center justify-between cursor-pointer bg-slate-50 hover:bg-slate-100"
                                onClick={() => setExpandedList(expandedList === list.id ? null : list.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`transform transition-transform ${expandedList === list.id ? 'rotate-90' : ''}`}>
                                        <div className="icon-chevron-right text-slate-400"></div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">{list.name}</h3>
                                        <p className="text-xs text-slate-500">Created {list.createdAt} • {list.companies.length} Companies</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); handleExportList(list); }}
                                        className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-white rounded"
                                        title="Export JSON"
                                    >
                                        <div className="icon-download w-4 h-4"></div>
                                    </button>
                                    <button 
                                        onClick={(e) => { e.stopPropagation(); handleDeleteList(list.id); }}
                                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-white rounded"
                                        title="Delete List"
                                    >
                                        <div className="icon-trash w-4 h-4"></div>
                                    </button>
                                </div>
                            </div>

                            {/* List Content */}
                            {expandedList === list.id && (
                                <div className="border-t border-slate-200">
                                    {list.companies.length > 0 ? (
                                        <ul className="divide-y divide-slate-100">
                                            {list.companies.map(companyId => {
                                                const company = MOCK_COMPANIES.find(c => c.id === companyId);
                                                if (!company) return null;
                                                return (
                                                    <li key={company.id} className="p-4 hover:bg-slate-50 flex items-center justify-between group">
                                                        <div 
                                                            className="flex items-center cursor-pointer" 
                                                            onClick={() => onSelectCompany(company.id)}
                                                        >
                                                            <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold mr-3 ${company.logoColor || 'bg-gray-100'}`}>
                                                                {company.name.substring(0, 2).toUpperCase()}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-slate-900">{company.name}</p>
                                                                <p className="text-xs text-slate-500">{company.industry}</p>
                                                            </div>
                                                        </div>
                                                        <button 
                                                            onClick={(e) => handleRemoveFromList(list.id, company.id, e)}
                                                            className="text-xs text-red-500 opacity-0 group-hover:opacity-100 hover:underline"
                                                        >
                                                            Remove
                                                        </button>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    ) : (
                                        <div className="p-8 text-center text-slate-400 text-sm">
                                            List is empty. Go to Discover to add companies.
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Create New List"
            >
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">List Name</label>
                        <input 
                            type="text" 
                            className="input-field" 
                            placeholder="e.g., Q3 High Priority Targets"
                            value={newListName}
                            onChange={(e) => setNewListName(e.target.value)}
                        />
                    </div>
                    <div className="flex justify-end gap-3 mt-6">
                        <button 
                            onClick={() => setShowCreateModal(false)}
                            className="btn btn-secondary"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleCreateList}
                            className="btn btn-primary"
                        >
                            Create List
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
}