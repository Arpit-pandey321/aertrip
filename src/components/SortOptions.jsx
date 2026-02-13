import { useDispatch, useSelector } from "react-redux";
import { sortFlights } from "../features/flights/flightsSlice";

const SortOptions = () => {
  const dispatch = useDispatch();
  const sortBy = useSelector((state) => state.flights.sortBy);

  return (
    <div className="mb-3">

      <button
        className="btn btn-outline-primary me-2"
        onClick={() => dispatch(sortFlights("priceLow"))}
      >
        Price Low to High {sortBy === "priceLow" && "↓"}
      </button>

      <button
        className="btn btn-outline-primary me-2"
        onClick={() => dispatch(sortFlights("duration"))}
      >
        Duration Shortest {sortBy === "duration" && "↓"}
      </button>

      <button
        className="btn btn-outline-primary me-2"
        onClick={() => dispatch(sortFlights("depart"))}
      >
        Depart Earliest {sortBy === "depart" && "↓"}
      </button>

      <button
        className="btn btn-outline-primary"
        onClick={() => dispatch(sortFlights("arrival"))}
      >
        Arrival Earliest {sortBy === "arrival" && "↓"}
      </button>

    </div>
  );
};

export default SortOptions;
