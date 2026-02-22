function Sidebar({ currentView, onChangeView }) {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'icon-layout-dashboard' },
        { id: 'companies', label: 'Discover Companies', icon: 'icon-search' },
        { id: 'lists', label: 'My Lists', icon: 'icon-list' },
        { id: 'saved', label: 'Saved Searches', icon: 'icon-bookmark' },
    ];

    return (
        <aside className="w-[var(--sidebar-width)] bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 border-r border-slate-800 z-30">
            <div className="h-[var(--header-height)] flex items-center px-6 border-b border-slate-800">
                <div className="icon-telescope text-indigo-400 text-2xl mr-3"></div>
                <span className="font-bold text-lg tracking-wide">VentureScope</span>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-3 custom-scroll">
                <div className="space-y-1">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => onChangeView(item.id)}
                            className={`w-full flex items-center px-3 py-3 text-sm font-medium rounded-md transition-colors ${
                                currentView === item.id
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <div className={`${item.icon} text-lg mr-3`}></div>
                            {item.label}
                        </button>
                    ))}
                </div>

                <div className="mt-8 px-3">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Workspace
                    </h3>
                    <div className="space-y-1">
                        <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white">
                            <div className="icon-settings text-lg mr-3"></div>
                            Settings
                        </button>
                        <button className="w-full flex items-center px-3 py-2 text-sm font-medium text-slate-300 rounded-md hover:bg-slate-800 hover:text-white">
                            <div className="icon-circle-help text-lg mr-3"></div>
                            Help & Support
                        </button>
                    </div>
                </div>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-bold text-white">
                        JS
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-white">John Smith</p>
                        <p className="text-xs text-slate-400">Pro Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}