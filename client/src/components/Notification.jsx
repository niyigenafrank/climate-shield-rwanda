import { useEffect } from "react";

const typeStyles = {
  success: "bg-green-100 border-green-500 text-green-800",
  error: "bg-red-100 border-red-500 text-red-800",
  warning: "bg-yellow-100 border-yellow-500 text-yellow-800",
  info: "bg-blue-100 border-blue-500 text-blue-800",
};

const Notification = ({ type = "info", message, onClose, duration = 5000 }) => {
  useEffect(() => {
    if (!duration || !onClose) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm animate-slide-in">
      <div className={`border-l-4 rounded-lg p-4 shadow-lg ${typeStyles[type] || typeStyles.info}`}>
        <div className="flex items-start justify-between">
          <p className="text-sm font-medium">{message}</p>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-3 text-lg leading-none hover:opacity-70"
            >
              &times;
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notification;
