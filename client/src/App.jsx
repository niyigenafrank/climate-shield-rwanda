import { BrowserRouter, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { WeatherProvider } from "./context/WeatherContext";
import { LanguageProvider } from "./context/LanguageContext";
import AppRoutes from "./routes";

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <WeatherProvider>
            <Routes>
              {AppRoutes}
            </Routes>
          </WeatherProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
