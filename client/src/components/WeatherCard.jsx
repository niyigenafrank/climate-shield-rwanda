import { getWeatherIcon, getWindDirection } from "../utils/helpers";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { temp, condition, humidity, windSpeed, windDeg, location } = weather;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{location || "Current Location"}</h3>
          <p className="text-sm text-gray-500">Current Weather</p>
        </div>
        <span className="text-4xl">{getWeatherIcon(condition)}</span>
      </div>

      <div className="flex items-baseline mb-4">
        <span className="text-5xl font-bold text-gray-900">{Math.round(temp)}</span>
        <span className="text-2xl text-gray-500 ml-1">&deg;C</span>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-green-50 rounded-lg p-3">
          <p className="text-gray-500">Condition</p>
          <p className="font-semibold text-gray-800 capitalize">{condition}</p>
        </div>
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-gray-500">Humidity</p>
          <p className="font-semibold text-gray-800">{humidity}%</p>
        </div>
        <div className="bg-yellow-50 rounded-lg p-3">
          <p className="text-gray-500">Wind</p>
          <p className="font-semibold text-gray-800">
            {windSpeed} m/s {getWindDirection(windDeg)}
          </p>
        </div>
        <div className="bg-purple-50 rounded-lg p-3">
          <p className="text-gray-500">Feels Like</p>
          <p className="font-semibold text-gray-800">{Math.round(temp)}&deg;C</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
