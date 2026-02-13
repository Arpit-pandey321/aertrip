import { useSelector } from "react-redux";
import FlightCard from "./FlightCard";

const FlightList = () => {
  const flights = useSelector((state) => state.flights.filteredFlights);

  return (
    <>
      <p><strong>{flights.length}</strong> Flights Found</p>

      {flights.map((flight) => (
        <FlightCard key={flight.id} flight={flight} />
      ))}
    </>
  );
};

export default FlightList;
