import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import "./styles/App.css";
import Homepage from "./pages/Homepage";
import Layout from "./Layouts/Layout";
import DetailPage from "./pages/DetailPage";
import defaultTrips from "./data/trips";

export default function App() {
  const [trips, setTrips] = useState(() => {
    const saved = localStorage.getItem("trips");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Se è un array valido ma vuoto, ripristina i defaultTrips
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultTrips;
      } catch {
        return defaultTrips;
      }
    }
    return defaultTrips;
  });

  useEffect(() => {
    if (trips.length > 0) {
      localStorage.setItem("trips", JSON.stringify(trips));
    } else {
      localStorage.removeItem("trips"); // evita array vuoto salvato
    }
  }, [trips]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route
            path="/"
            element={<Homepage trips={trips} setTrips={setTrips} />}
          />
          <Route
            path="/viaggi/:id"
            element={<DetailPage dynamicTrips={trips} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

