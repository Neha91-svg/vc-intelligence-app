function Dashboard({ onViewAllCompanies }) {
    const canvasRef = React.useRef(null);

    React.useEffect(() => {
        if (canvasRef.current) {
            const ctx = canvasRef.current.getContext('2d');
            
            // Destroy existing chart if any (though typically in React we'd store the instance)
            const existingChart = ChartJS.getChart(ctx);
            if(existingChart) existingChart.destroy();

            new ChartJS(ctx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                    datasets: [{
                        label: 'New Startups Tracked',
                        data: [65, 59, 80, 81, 56, 124],
                        backgroundColor: '#4f46e5',
                        borderRadius: 4,
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { beginAtZero: true, grid: { display: false } },
                        x: { grid: { display: false } }
                    }
                }
            });
        }
    }, []);

    const stats = [
        { label: 'Total Companies', value: '12,450', change: '+12%', icon: 'icon-building-2', color: 'indigo' },
        { label: 'New This Week', value: '145', change: '+5%', icon: 'icon-rocket', color: 'green' },
        { label: 'Watchlist Updates', value: '28', change: '+18%', icon: 'icon-bell', color: 'amber' },
        { label: 'Searches Run', value: '1,203', change: '+8%', icon: 'icon-search', color: 'blue' },
    ];

    return (
        <div className="space-y-6" data-name="dashboard-view" data-file="components/Dashboard.js">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                <p className="text-slate-500">Welcome back, here's what's happening in the ecosystem.</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <Card key={idx} className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
                            <span className="inline-flex items-center text-xs font-medium text-green-600 mt-2 bg-green-50 px-2 py-0.5 rounded">
                                <div className="icon-trending-up w-3 h-3 mr-1"></div>
                                {stat.change}
                            </span>
                        </div>
                        <div className={`p-3 rounded-lg ${
                            stat.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' :
                            stat.color === 'green' ? 'bg-green-50 text-green-600' :
                            stat.color === 'amber' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                            <div className={`${stat.icon} text-xl`}></div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chart */}
                <Card className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-slate-900">Market Activity</h3>
                        <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800">View Report</button>
                    </div>
                    <div className="h-64">
                        <canvas ref={canvasRef}></canvas>
                    </div>
                </Card>

                {/* Recent Activity / Quick Lists */}
                <Card>
                    <h3 className="text-lg font-bold text-slate-900 mb-4">Trending Sectors</h3>
                    <div className="space-y-4">
                        {[
                            { name: 'Generative AI', growth: '+124%', count: 450 },
                            { name: 'Climate Tech', growth: '+45%', count: 230 },
                            { name: 'FinTech Infrastructure', growth: '+22%', count: 180 },
                            { name: 'Digital Health', growth: '+15%', count: 310 },
                        ].map((sector, i) => (
                            <div key={i} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer" onClick={onViewAllCompanies}>
                                <div className="flex items-center">
                                    <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-500 mr-3 font-bold text-xs">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-slate-900">{sector.name}</p>
                                        <p className="text-xs text-slate-500">{sector.count} companies</p>
                                    </div>
                                </div>
                                <span className="text-xs font-bold text-green-600">{sector.growth}</span>
                            </div>
                        ))}
                    </div>
                    <button onClick={onViewAllCompanies} className="w-full mt-6 btn btn-secondary text-sm">
                        Explore All Sectors
                    </button>
                </Card>
            </div>
        </div>
    );
}