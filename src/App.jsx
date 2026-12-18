import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/appRoute";
import Navbar from "./components/navbar";
import { useEffect, useState } from "react";

function App() {
  const [isOnline, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <BrowserRouter>
      {!isOnline && (
        <div className="offline-banner">
          You are offline! Showing available cached content.
        </div>
      )}
      <Navbar />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
