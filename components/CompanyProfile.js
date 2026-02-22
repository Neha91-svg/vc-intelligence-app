function CompanyProfile({ companyId, onBack }) {
    const [company, setCompany] = React.useState(null);
    const [note, setNote] = React.useState('');
    const [isEnriching, setIsEnriching] = React.useState(false);
    const [enrichedData, setEnrichedData] = React.useState(null);
    const [toast, setToast] = React.useState(null);
    
    // List management state
    const [userLists, setUserLists] = React.useState([]);
    const [showListModal, setShowListModal] = React.useState(false);

    React.useEffect(() => {
        const found = MOCK_COMPANIES.find(c => c.id === companyId);
        if (found) {
            setCompany(found);
            // Load persistent data
            const savedNote = Storage.getCompanyNotes(companyId);
            setNote(savedNote);
            
            // Check for cached enrichment (simulate cache)
            const cachedEnrich = Storage.get(`enrich_${companyId}`, null);
            if (cachedEnrich) setEnrichedData(cachedEnrich);
        }
        setUserLists(Storage.getLists());
    }, [companyId]);

    const handleSaveNote = () => {
        Storage.saveCompanyNote(companyId, note);
        setToast({ message: "Note saved successfully", type: "success" });
    };

    const handleEnrich = () => {
        setIsEnriching(true);
        // Simulate API call
        setTimeout(() => {
            const simulatedData = {
                summary: `${company.name} is revolutionizing the ${company.industry} space with cutting-edge technology focused on ${company.tags[0]} and ${company.tags[1]}. They have recently scaled operations in ${company.location.split(',')[0]}.`,
                keywords: [...company.tags, "Innovation", "Growth", "Tech", "Future"],
                signals: [
                    { date: "2 days ago", text: "New CTO appointed from Google", type: "Hiring" },
                    { date: "1 week ago", text: "Featured in TechCrunch Top 50", type: "Press" },
                    { date: "1 month ago", text: "Patent granted for core algorithm", type: "IP" }
                ],
                lastUpdated: new Date().toLocaleString()
            };
            
            setEnrichedData(simulatedData);
            Storage.set(`enrich_${companyId}`, simulatedData);
            setIsEnriching(false);
            setToast({ message: "Data enrichment complete", type: "success" });
        }, 1500);
    };

    const handleAddToList = (listId) => {
        const lists = Storage.getLists();
        const listIndex = lists.findIndex(l => l.id === listId);
        if (listIndex >= 0) {
            if (!lists[listIndex].companies.includes(companyId)) {
                lists[listIndex].companies.push(companyId);
                Storage.saveLists(lists);
                setUserLists(lists);
                setToast({ message: `Added to ${lists[listIndex].name}`, type: "success" });
            } else {
                 setToast({ message: `Already in ${lists[listIndex].name}`, type: "info" });
            }
        }
        setShowListModal(false);
    };

    if (!company) return <LoadingSpinner />;

    return (
        <div className="space-y-6 max-w-6xl mx-auto" data-name="company-profile-view">
             {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Breadcrumb / Back */}
            <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-900 transition-colors">
                <div className="icon-arrow-left w-4 h-4 mr-2"></div>
                Back to Search
            </button>

            {/* Header */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="flex items-start">
                         <div className={`h-20 w-20 rounded-lg flex items-center justify-center text-3xl font-bold mr-6 ${company.logoColor}`}>
                            {company.name.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">{company.name}</h1>
                            <a href={`https://${company.domain}`} target="_blank" className="text-indigo-600 hover:underline flex items-center mt-1">
                                {company.domain}
                                <div className="icon-external-link w-3 h-3 ml-1"></div>
                            </a>
                            <div className="flex flex-wrap gap-2 mt-3">
                                <Badge color="indigo">{company.industry}</Badge>
                                <Badge color="blue">{company.fundingStage}</Badge>
                                <Badge color="green">{company.totalFunding}</Badge>
                                <Badge color="gray">{company.location}</Badge>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => setShowListModal(true)} className="btn btn-secondary">
                            <div className="icon-plus w-4 h-4 mr-2"></div>
                            Add to List
                        </button>
                        <button 
                            onClick={handleEnrich} 
                            disabled={isEnriching}
                            className={`btn ${isEnriching ? 'bg-indigo-400 cursor-not-allowed text-white' : 'btn-primary'}`}
                        >
                            {isEnriching ? (
                                <>
                                    <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
                                    Enriching...
                                </>
                            ) : (
                                <>
                                    <div className="icon-wand-sparkles w-4 h-4 mr-2"></div>
                                    Enrich Data
                                </>
                            )}
                        </button>
                    </div>
                </div>
                
                <p className="mt-6 text-slate-600 max-w-4xl text-lg leading-relaxed">
                    {company.description}
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Details & Enrichment */}
                <div className="lg:col-span-2 space-y-6">
                    
                    {/* Enrichment Section */}
                    {enrichedData ? (
                        <Card className="border-indigo-100 bg-indigo-50/30">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-indigo-900 flex items-center">
                                    <div className="icon-sparkles text-indigo-600 mr-2"></div>
                                    AI Insights
                                </h3>
                                <span className="text-xs text-indigo-400">Updated: {enrichedData.lastUpdated}</span>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-indigo-900 uppercase tracking-wide mb-1">Executive Summary</h4>
                                    <p className="text-slate-700">{enrichedData.summary}</p>
                                </div>
                                
                                <div>
                                    <h4 className="text-sm font-semibold text-indigo-900 uppercase tracking-wide mb-2">Growth Signals</h4>
                                    <div className="space-y-2">
                                        {enrichedData.signals.map((signal, i) => (
                                            <div key={i} className="flex items-start bg-white p-3 rounded border border-indigo-100">
                                                <div className="icon-activity text-indigo-500 mt-0.5 mr-3 w-4 h-4"></div>
                                                <div>
                                                    <p className="text-sm font-medium text-slate-900">{signal.text}</p>
                                                    <div className="flex gap-2 text-xs text-slate-500 mt-1">
                                                        <span>{signal.type}</span> • <span>{signal.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-sm font-semibold text-indigo-900 uppercase tracking-wide mb-2">Derived Keywords</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {enrichedData.keywords.map((kw, i) => (
                                            <span key={i} className="px-2 py-1 bg-white border border-indigo-200 text-indigo-700 text-xs rounded-md">
                                                {kw}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <Card className="text-center py-12 border-dashed">
                            <div className="icon-database text-slate-300 w-12 h-12 mx-auto mb-3"></div>
                            <h3 className="text-lg font-medium text-slate-900">No enriched data available</h3>
                            <p className="text-slate-500 mb-6 max-w-md mx-auto">
                                Run our enrichment engine to gather real-time signals, web presence data, and growth metrics for {company.name}.
                            </p>
                            <button onClick={handleEnrich} className="btn btn-secondary">
                                <div className="icon-wand-sparkles w-4 h-4 mr-2"></div>
                                Start Enrichment
                            </button>
                        </Card>
                    )}

                    {/* Basic Info Grid */}
                    <Card>
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Firmographics</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {[
                                { label: "Founded", value: company.founded, icon: "icon-calendar" },
                                { label: "Employees", value: company.employees, icon: "icon-users" },
                                { label: "Location", value: company.location, icon: "icon-map-pin" },
                                { label: "Est. Revenue", value: "$1M - $5M", icon: "icon-dollar-sign" },
                                { label: "Ownership", value: "Private", icon: "icon-briefcase" },
                                { label: "Legal Name", value: `${company.name}, Inc.`, icon: "icon-file-text" },
                            ].map((item, i) => (
                                <div key={i}>
                                    <div className="flex items-center text-slate-500 mb-1">
                                        <div className={`${item.icon} w-3 h-3 mr-1.5`}></div>
                                        <span className="text-xs font-medium uppercase">{item.label}</span>
                                    </div>
                                    <p className="text-slate-900 font-medium">{item.value}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>

                {/* Right Column: Notes & Lists */}
                <div className="space-y-6">
                    <Card className="h-full flex flex-col">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-slate-900">Analyst Notes</h3>
                            <button onClick={handleSaveNote} className="text-xs font-medium text-indigo-600 hover:text-indigo-800">Save</button>
                        </div>
                        <textarea
                            className="flex-1 w-full border border-slate-200 rounded-md p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 resize-none min-h-[200px]"
                            placeholder="Add your private notes, investment thesis, or meeting logs here..."
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                        ></textarea>
                         <p className="text-xs text-slate-400 mt-2">
                            Notes are stored locally in your browser.
                        </p>
                    </Card>
                </div>
            </div>

            {/* List Selection Modal */}
            <Modal
                isOpen={showListModal}
                onClose={() => setShowListModal(false)}
                title="Add to List"
            >
                {userLists.length > 0 ? (
                    <div className="space-y-2">
                        {userLists.map(list => (
                            <button
                                key={list.id}
                                onClick={() => handleAddToList(list.id)}
                                className="w-full text-left px-4 py-3 rounded hover:bg-slate-50 border border-transparent hover:border-slate-200 flex items-center justify-between group transition-all"
                            >
                                <div className="flex items-center">
                                    <div className="icon-list text-slate-400 group-hover:text-indigo-500 mr-3"></div>
                                    <span className="text-slate-700 font-medium">{list.name}</span>
                                </div>
                                <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{list.companies.length} items</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-6">
                        <p className="text-slate-500 mb-4">You haven't created any lists yet.</p>
                    </div>
                )}
                <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                     <p className="text-xs text-slate-400">Go to "My Lists" to create new lists.</p>
                </div>
            </Modal>
        </div>
    );
}