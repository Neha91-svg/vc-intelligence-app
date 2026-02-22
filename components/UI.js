// Basic UI Components
const Card = ({ children, className = "" }) => (
    <div className={`card p-6 ${className}`}>
        {children}
    </div>
);

const Badge = ({ children, color = "indigo" }) => {
    const colorClasses = {
        indigo: "bg-indigo-100 text-indigo-800",
        green: "bg-green-100 text-green-800",
        blue: "bg-blue-100 text-blue-800",
        yellow: "bg-yellow-100 text-yellow-800",
        gray: "bg-gray-100 text-gray-800",
        red: "bg-red-100 text-red-800",
    };
    return (
        <span className={`badge ${colorClasses[color] || colorClasses.indigo}`}>
            {children}
        </span>
    );
};

const LoadingSpinner = () => (
    <div className="flex justify-center items-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
    </div>
);

const Toast = ({ message, type = "success", onClose }) => {
    React.useEffect(() => {
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const bg = type === "success" ? "bg-green-600" : "bg-red-600";

    return (
        <div className={`fixed bottom-4 right-4 ${bg} text-white px-4 py-3 rounded shadow-lg flex items-center gap-3 z-50 animate-fade-in-up`}>
            <span>{message}</span>
            <button onClick={onClose} className="hover:opacity-75">
                <div className="icon-x w-4 h-4"></div>
            </button>
        </div>
    );
};

// Simple Modal
const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-900">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                        <div className="icon-x w-5 h-5"></div>
                    </button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
}