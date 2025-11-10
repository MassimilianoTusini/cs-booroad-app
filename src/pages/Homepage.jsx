import { useState, useMemo } from "react";
import TravelCards from "../components/TravelCards";
import AddTripOverlay from "../components/AddTripOverlay";
import defaultTrips from "../data/trips";

export default function Homepage({ trips, setTrips }) {
  const [showAddTrip, setShowAddTrip] = useState(false);

  const handleAddTrip = (newTrip) => {
    setTrips((prevTrips) => [...prevTrips, newTrip]);
    setShowAddTrip(false);
  };

  const handleDeleteTrip = (id) => {
    setTrips((prevTrips) => prevTrips.filter((trip) => trip.id !== id));
  };

  const handleRestoreDefault = () => {
    setTrips(defaultTrips);
  };

  // 🧠 Verifica se i viaggi attuali sono diversi da quelli di default
  const isModified = useMemo(() => {
    if (trips.length !== defaultTrips.length) return true;
    // Controllo per differenze anche se le lunghezze coincidono
    return trips.some(
      (trip, i) =>
        trip.id !== defaultTrips[i].id ||
        trip.name !== defaultTrips[i].name
    );
  }, [trips]);

  return (
    <div className="page">
      <h1 className="header-title">Benvenuto, </h1>

      <TravelCards
        trips={trips}
        onAddTrip={() => setShowAddTrip(true)}
        onDeleteTrip={handleDeleteTrip}
      />
      <div className="btn-flex">
        {/* 🔁 Mostra il bottone se l'elenco è diverso dai default */}
        {isModified && (
          <button
            className="restore-btn"
            onClick={handleRestoreDefault}
            style={{
              marginTop: "2rem",
              transition: "opacity 0.3s ease",
              opacity: isModified ? 1 : 0,
            }}
          >
            Ripristina viaggi
          </button>
        )}
      </div>

      {showAddTrip && (
        <AddTripOverlay
          onClose={() => setShowAddTrip(false)}
          onAdd={handleAddTrip}
        />
      )}
    </div>
  );
}
