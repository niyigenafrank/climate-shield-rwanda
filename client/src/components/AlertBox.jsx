import { getRelativeTime } from "../utils/formatDate";
import { classNames } from "../utils/helpers";

const severityColors = {
  low: "border-yellow-400 bg-yellow-50",
  medium: "border-orange-400 bg-orange-50",
  high: "border-red-400 bg-red-50",
  critical: "border-red-600 bg-red-100",
};

const severityIcons = {
  low: "🟡",
  medium: "🟠",
  high: "🔴",
  critical: "🚨",
};

const AlertBox = ({ alert, onDismiss }) => {
  const { title, message, severity, type, createdAt } = alert;
  const colorClass = severityColors[severity] || severityColors.low;

  return (
    <div className={classNames("border-l-4 rounded-lg p-4 mb-3 shadow-sm", colorClass)}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <span className="text-xl mt-1">{severityIcons[severity]}</span>
          <div>
            <div className="flex items-center space-x-2">
              <h4 className="font-semibold text-gray-900">{title}</h4>
              <span className="text-xs uppercase tracking-wide text-gray-500 bg-white px-2 py-0.5 rounded-full">
                {type}
              </span>
            </div>
            <p className="text-sm text-gray-700 mt-1">{message}</p>
            <span className="text-xs text-gray-400 mt-2 block">{getRelativeTime(createdAt)}</span>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={() => onDismiss(alert._id)}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none"
            title="Dismiss"
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
};

export default AlertBox;
